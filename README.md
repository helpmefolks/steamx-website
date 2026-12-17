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
3. Deploy. The HTML form is named `contact` and uses Netlify Forms; in the Netlify site dashboard,
   enable Forms and configure the notification email under form notifications.
4. Submit a test enquiry and confirm that it appears in Netlify Forms and reaches the configured
   notification address.
5. Add `thesteamx.com` and `www.thesteamx.com` as custom domains in Netlify, then apply the DNS
   records shown in its dashboard.

Before changing nameservers or DNS records, check existing MX records and preserve the email
provider's MX, SPF, DKIM and DMARC records. The website DNS changes should not interrupt mail.
