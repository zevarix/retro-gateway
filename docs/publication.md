# Publication readiness

The intended production origin is `https://retrogateway.com/`. The static site
build produces a root-relative artifact with a canonical URL, Open Graph and
Twitter metadata, a one-page sitemap, robots instructions and bundled font
and theme license notices. Do not serve this artifact at an unconfigured
repository subpath.

## Link check — December 13, 2026 UTC

The public Fetcher and Distro homepages and guides, and the Zevarix Themes
site, returned HTTP 200 through the control host. Earlier Arcade Builders
checks failed certificate hostname validation, so the entry temporarily
linked to its repository. Subsequent December 13 checks confirm that GitHub
Pages now reports an approved certificate for both arcade.builders and
www.arcade.builders (expires March 13, 2027). Normal verified HTTPS requests
to the homepage, www alias and handbook returned HTTP 200; www redirects to
the HTTPS apex. The direct website CTA and separate repository link are
restored. HTTPS enforcement remains off in Pages and is owned by
[Arcade Builders #3](https://github.com/zevarix/arcade-builders/issues/3).
Do not bypass certificate verification.

## Zevarix project domains

Peder identified `themes.zevarix.com` as the intended Themes website and
`plt.zevarix.com` as the website for Pantheon Local Tools (PLT). On December 13, neither new
hostname resolved from the control host. Themes' current GitHub Pages site
still uses its existing working URL and has no custom domain configured.
Keep the existing Themes CTA and repository link until its new HTTPS origin
serves the correct site. Then update the CTA and verify its destination in
the live browser. PLT remains separate from the retro catalogue; the
Zevarix Studios colophon link connects the broader portfolio.

## Reviewed artifact promotion

The manual-only **Publish reviewed site** workflow takes the exact reviewed
main commit SHA and the successful **Validate site** push run ID for that
commit. It refuses a different branch, stale main revision, failed or unrelated
validation run, or Pages configuration without the expected custom domain.
It downloads the named static-site artifact from that exact run instead of
rebuilding a different candidate. The deploy job rechecks main and the
destination before promoting the artifact through the github-pages environment.

No push or pull request triggers publication. Before an authorized first
deployment, enable GitHub Actions as the Pages source, configure
retrogateway.com, and restrict the github-pages environment to main with the
available review protections. The workflow does not enable Pages or configure
the domain. Verify HTTPS once GitHub has issued the matching certificate;
never bypass certificate validation. The production workflow remains
unexercised until the destination and deployment are authorized.

## Release boundary

- Matching native screenshot pairs are in place (see [capture provenance](screenshots.md)). Inspect the exact final browser artifacts and check product links before integration.
- Review and integrate the exact approved website candidate under the
  repository's merge policy.
- Obtain the applicable authorization for GitHub Pages configuration and
  custom-domain publication. Verify existing Pages state, domain ownership,
  DNS records and certificate issuance before modifying configuration.
- Publish only the reviewed static build. Verify the actual HTTPS homepage,
  both appearances, the images, navigation, crawler files and license
  notices. Recheck all external project links at launch.

This branch prepares the manual publication workflow, but does not enable Pages, modify DNS, dispatch that workflow, or deploy the website.
