# STEAMX website

## Local preview

From the repository root, run:

```sh
npx serve .
```

Open the local URL printed by `serve`. Netlify Forms submission is available only after deployment
to Netlify; a local submission will not be delivered.

## Netlify setup

1. Create a Netlify site and connect this repository.
2. Leave the base directory empty (the site is the repository root). Keep the build command empty
   and set the publish directory to `.`.
3. Deploy. Netlify Forms is enabled automatically for static HTML forms; no separate Forms toggle is
   required. After this form is present in a deployment, open the site dashboard and confirm
   `contact` appears under **Forms**.
4. Under **Forms > Form notifications**, configure `steamx2026@gmail.com` as the notification
   address. Submit a test enquiry and confirm that it appears in Netlify Forms and reaches that
   address.
5. Add `thesteamx.com` and `www.thesteamx.com` as custom domains in Netlify, then apply the DNS
   records shown in its dashboard.

Before changing nameservers or DNS records, check existing MX records and preserve the email
provider's MX, SPF, DKIM and DMARC records. The website DNS changes should not interrupt mail.
