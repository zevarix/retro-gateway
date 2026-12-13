# Publication readiness

The intended production origin is `https://retrogateway.com/`. The static site
build produces a root-relative artifact with a canonical URL, Open Graph and
Twitter metadata, a one-page sitemap, robots instructions and bundled font
and theme license notices. Do not serve this artifact at an unconfigured
repository subpath.

## Link check — December 13, 2026 UTC

The public Fetcher and Distro homepages and guides, and the Zevarix Themes
site, returned HTTP 200 through the control host. The Arcade Builders custom
domain returned an HTTPS certificate hostname mismatch. GitHub Pages reports
that custom domain with HTTPS enforcement off. Its default GitHub Pages URL
redirects to HTTP on the custom domain. The Gateway entry therefore links to
the public Arcade Builders repository until the project has a verified HTTPS
website. Do not disable certificate verification or downgrade the public CTA
to HTTP.

## Release boundary

- Finish the current Fetcher matching screenshot refresh (#2), inspect the
  exact final browser artifacts and check product links.
- Review and integrate the exact approved website candidate under the
  repository's merge policy.
- Obtain the applicable authorization for GitHub Pages configuration and
  custom-domain publication. Verify existing Pages state, domain ownership,
  DNS records and certificate issuance before modifying configuration.
- Publish only the reviewed static build. Verify the actual HTTPS homepage,
  both appearances, the images, navigation, crawler files and license
  notices. Recheck Arcade Builders HTTPS before restoring its direct CTA.

This branch does not enable Pages, modify DNS, or deploy the website.
