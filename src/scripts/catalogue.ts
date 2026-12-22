import {products, type Mode} from "../data/products";
import {palettes, getPalette, isMode, type Palette} from "../data/themes";

const root = document.documentElement;
const preference = window.matchMedia("(prefers-color-scheme: dark)");
const key = "retro-gateway-preferences-v1";
interface Preferences { palette: string; mode: Mode | null }

function readPreferences(): Preferences {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "{}");
    if (saved && typeof saved === "object") {
      const palette = "palette" in saved && typeof saved.palette === "string" ? getPalette(saved.palette).id : "grey-box";
      const mode = "mode" in saved && isMode(saved.mode) ? saved.mode : null;
      return {palette, mode};
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  return {palette:"grey-box",mode:null};
}
const state = readPreferences();
function persist(): void {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* Preference still applies in memory. */ }
}

function luminance(hex: string): number {
  const full = hex.length===4 ? "#" + [...hex.slice(1)].map(c=>c+c).join("") : hex;
  const channels = [1,3,5].map(index=>parseInt(full.slice(index,index+2),16)/255).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4);
  return (channels[0]??0)*.2126+(channels[1]??0)*.7152+(channels[2]??0)*.0722;
}
function contrast(a:string,b:string):number {
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function textColor(candidate:string,fallback:string,backgrounds:readonly string[]):string {
  const choices=[candidate,fallback,"#161616","#f9f9f9"];
  return choices.find(color=>backgrounds.every(b=>contrast(color,b)>=4.5)) ??
    choices.reduce((best,color)=>Math.min(...backgrounds.map(b=>contrast(color,b)))>Math.min(...backgrounds.map(b=>contrast(best,b)))?color:best);
}

function applyTheme(): void {
  const p:Palette = getPalette(state.palette);
  const mode:Mode = state.mode ?? (preference.matches?"dark":"light");
  const v = p[mode];
  root.dataset["mode"]=mode;
  root.dataset["palette"]=p.id;
  root.style.colorScheme=mode;
  for(const [token,value] of Object.entries(v)) root.style.setProperty("--"+token,value);
  // Preserve exported upstream values; make site text legible on both surfaces.
  root.style.setProperty("--ink2",textColor(v.ink2,v.ink,[v.ground,v.card,v.panel]));
  root.style.setProperty("--ink3",textColor(v.ink3,v.ink,[v.ground,v.card,v.panel]));
  const detail=textColor(v.detail,v.ink,[v.ground,v.card,v.panel]);
  root.style.setProperty("--detail",detail);
  root.style.setProperty("--detail-on",textColor("#ffffff","#161616",[detail]));
  root.style.setProperty("--side-text",textColor("#f2f2f0","#161616",[v.sidebar]));
  root.style.setProperty("--side-muted",textColor("#cfd3da","#161616",[v.sidebar]));
  root.style.setProperty("--side-accent",textColor(p.pop[2] ?? "#a7d8bc","#f2f2f0",[v.sidebar]));
  root.style.setProperty("--side-brand",textColor("#ff8985","#f2f2f0",[v.sidebar]));
  root.style.setProperty("--focus",detail);
  p.pop.forEach((color,index)=>root.style.setProperty("--pop"+(index+1),color));
  const status = mode==="light"
    ? {"word-red":"#c1272d","amber-ink":"#8a5f00","amber-bg":"#f8edd3","green-ink":"#1d7a38","green-bg":"#e3f0e6","info-ink":"#175cd3","info-bg":"#e8effc"}
    : {"word-red":"#f0524f","amber-ink":"#d2a24a","amber-bg":"#3a2f14","green-ink":"#4caf6a","green-bg":"#17301f","info-ink":"#7ea2ec","info-bg":"#16264a"};
  for(const [token,value] of Object.entries(status))root.style.setProperty("--"+token,token==="word-red"?textColor(value,v.ink,[v.card,v.ground]):value);
  document.querySelectorAll<HTMLButtonElement>("[data-appearance]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset["appearance"]===mode)));
  document.querySelectorAll<HTMLElement>(".mode-toggle").forEach(toggle=>toggle.dataset["mode"]=mode);
  document.querySelectorAll<HTMLButtonElement>(".swatch-card[data-palette]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset["palette"]===p.id)));
  const name=document.getElementById("nowShowingName");
  const currentMode=document.getElementById("nowShowingMode");
  const swatches=document.getElementById("nowShowingSwatches");
  if(name)name.textContent=p.name+(p.proposal?" · design proposal":"");
  if(currentMode)currentMode.textContent=mode;
  if(swatches)swatches.replaceChildren(...p.pop.map(color=>{const swatch=document.createElement("i");swatch.style.background=color;return swatch;}));
}
document.querySelectorAll<HTMLButtonElement>("[data-appearance]").forEach(button=>button.addEventListener("click",()=>{
  if(isMode(button.dataset["appearance"])){state.mode=button.dataset["appearance"];persist();applyTheme();}
}));
document.querySelectorAll<HTMLButtonElement>(".swatch-card[data-palette]").forEach(button=>button.addEventListener("click",()=>{
  state.palette=getPalette(button.dataset["palette"]??"").id;persist();applyTheme();
}));
preference.addEventListener("change",()=>{if(state.mode===null)applyTheme();});
document.getElementById("exportPaletteGallery")?.addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({pack:"retro-gateway-gallery",palettes},null,2)+"\n"],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");link.href=url;link.download="retro-gateway-palettes.json";
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
applyTheme();

const destinations=[
  ...products.map(p=>({label:p.name,number:p.number,target:p.id})),
  {label:"The loop — guided setup",number:"LOOP",target:"loop"},
  {label:"Zevarix Themes — Theme gallery",number:"THEMES",target:"themes"},
  {label:"Retro Media — Orbit icon gallery",number:"MEDIA",target:"media"},
  {label:"Colophon",number:"END",target:"colophon"}
];
function setupJump():void {
  const dialog=document.querySelector<HTMLDialogElement>("#jumpDialog");
  const input=document.querySelector<HTMLInputElement>("#jumpInput");
  const list=document.getElementById("jumpList");
  const trigger=document.getElementById("jumpBtn");
  if(!dialog||!input||!list||!trigger)return;
  let active=0;
  let filtered=destinations.slice();
  function navigate(target:string):void {
    dialog?.close();
    const element=document.getElementById(target);
    if(element){element.setAttribute("tabindex","-1");element.focus({preventScroll:true});element.scrollIntoView({block:"start"});history.replaceState(null,"","#"+target);}
  }
  function render():void {
    if(!input||!list)return;
    const query=input.value.trim().toLowerCase();
    filtered=destinations.filter(item=>(item.number+" "+item.label).toLowerCase().includes(query));
    active=Math.max(0,Math.min(active,filtered.length-1));
    const rows=filtered.map((item,index)=>{
      const li=document.createElement("li"),button=document.createElement("button");
      button.type="button";button.classList.toggle("active",index===active);
      const number=document.createElement("span"),label=document.createElement("span");
      number.className="no";number.textContent=item.number;label.textContent=item.label;
      button.append(number,label);button.addEventListener("click",()=>navigate(item.target));li.append(button);return li;
    });
    if(!rows.length){const empty=document.createElement("li");empty.className="jump-empty";empty.textContent="No matching section.";rows.push(empty);}
    list.replaceChildren(...rows);
  }
  function open():void {
    if(!dialog||!input)return;
    if(!dialog.open)dialog.showModal();input.value="";active=0;render();input.focus();
  }
  trigger.addEventListener("click",open);
  document.getElementById("jumpClose")?.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  input.addEventListener("input",()=>{active=0;render();});
  input.addEventListener("keydown",event=>{
    if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();active+=event.key==="ArrowDown"?1:-1;render();}
    if(event.key==="Enter"){event.preventDefault();const selected=filtered[active];if(selected)navigate(selected.target);}
  });
  document.addEventListener("keydown",event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();if(dialog.open)dialog.close();else open();}
  });
}
setupJump();
