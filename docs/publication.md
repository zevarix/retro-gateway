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
restored. HTTPS enforcement and the secure cutover were subsequently
verified in [Arcade Builders #3](https://github.com/zevarix/arcade-builders/issues/3).
Do not bypass certificate verification.

## Zevarix project domains

Themes now has the verified custom domain `https://themes.zevarix.com/`.
On December 13, 2026 the direct HTTPS URL returned HTTP 200, the former
GitHub Pages URL redirected to it, and GitHub reported verified domain
ownership and HTTPS enforcement. Link directly to the new site while
retaining the Themes repository link.

`https://plt.zevarix.com/` is the verified Pantheon Local Tools (PLT)
website. Its migration preserves the legacy signed APT entry point
([PLT #179](https://github.com/zevarix/pantheon-local-tools/issues/179)).
PLT remains a separate project, not part of the retro catalogue. The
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
never bypass certificate validation. The production domain is verified and HTTPS enforcement is enabled.

After deploying, a separate read-only job retrieves the same validated
artifact and compares its bytes with ordinary live GET responses. It checks
the root, explicit index, sitemap, robots, social image, license notices,
and canonical HTTPS redirects. An empty HTTP 200, altered or stale body,
unexpected destination, or TLS failure does not satisfy this gate. Bounded
retries allow propagation; a persistent mismatch fails the workflow.
The job has no publication permission and does not automatically redeploy.
This check detects delivery regressions such as
[issue #7](https://github.com/zevarix/retro-gateway/issues/7); it cannot prove
future cache stability.

## Search discovery notification

The site ships a deliberately public IndexNow host-verification text file.
The live artifact comparison includes that file. The manual publication
workflow has an optional **notify_indexnow** checkbox, off by default.
Enable it only for the initial canonical homepage notification or a
genuine homepage content update that has not already been notified.

After successful live verification, the notification script rechecks the
homepage and public ownership file against the same artifact, then sends
one HTTPS POST for the canonical homepage to the official IndexNow API.
HTTP 200 means receipt; 202 means receipt with key validation pending.
Neither proves indexing or ranking. The step does not automatically retry,
and workflow reruns skip it to avoid repeating an uncertain submission.
Record the result before considering a separate notification. Google uses
its own sitemap and Search Console mechanisms, not IndexNow.

See the [official protocol](https://www.indexnow.org/documentation).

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

Workflow edits do not grant production publication authority. Run the
manual gate only for an approved exact artifact. Successful live acceptance
is separate from ongoing monitoring of public availability.
