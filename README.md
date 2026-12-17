# STEAMX website

Standalone static copy of the STEAMX landing pages. It is plain HTML, CSS and JavaScript; there
is no build step and the site does not import from the LMS frontend.

## Structure

- `index.html`, `contact.html`: home page (the client's About content) and contact page.
- `thank-you.html`, `404.html`: form confirmation and not-found pages.
- `styles.css`: hand-written responsive styles. Brand colours come from the logo and are shown as
  soft tints at rest; the full colour appears only on hover. Each coloured element takes one
  `c-orange`, `c-yellow`, `c-blue`, `c-green` or `c-pink` class that sets its colour tokens.
- `config.js`, `site.js`, `contact.js`: LMS/mail links and contact form behavior.
- `assets/`: hero artwork (`hero-960/1600/2400.webp`), logos, favicons and social preview image.
- `netlify.toml`, `robots.txt`, `sitemap.xml`: hosting, crawler and sitemap configuration.

## Local preview

From the repository root, run:

```sh
npx serve .
```

Open the local URL printed by `serve`. Netlify Forms submission is available only after deployment
to Netlify; a local submission will not be delivered.

## Netlify deployment

1. Create a Netlify site and connect this repository.
2. Leave the base directory empty (the site is the repository root). Keep the build command empty
   and set the publish directory to `.`.
3. Deploy. The HTML form is named `contact` and uses Netlify Forms; in the Netlify site dashboard,
   enable Forms and configure the notification email under form notifications.
4. Submit a test enquiry and confirm that it appears in Netlify Forms and reaches the configured
   notification address.
5. Add `thesteamx.com` and `www.thesteamx.com` as custom domains in Netlify, then apply the DNS
   records shown in its dashboard.

Before changing nameservers or DNS records, check existing MX records and preserve the email
provider's MX, SPF, DKIM and DMARC records. The website DNS changes should not interrupt mail.

## Configuration

Edit `config.js` to change the LMS destination; every link marked `data-lms-link` reads that value.
For staging, set `lmsUrl` to `https://learn.version26.in`. The default is
`https://learn.thesteamx.com`.

`contactEmail` is currently the placeholder `hello@example.com`. Replace it with the address the
client wants to publish; the contact page uses it for the visible `mailto:` fallback. Netlify form
notifications are configured separately in the Netlify dashboard.

## Moving to another host

The HTML, CSS, JavaScript and assets can be hosted on S3 + CloudFront or Cloudflare Pages without a
build step. Keep the existing page paths and configure the host to serve `404.html` for missing
paths. Netlify Forms will not work after leaving Netlify: replace it with a form endpoint or another
hosted form service, update the form action and submission handling, and test delivery before
switching DNS.

The hosting account, domain registration and DNS should be owned by the client. Give the
implementation team delegated access rather than registering the production site under a
contractor-owned account.
