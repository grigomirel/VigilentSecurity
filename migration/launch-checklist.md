# Domain migration launch checklist

## Before DNS cutover

- Upload the new site to the `vigilent-security.ro` hosting account with `.htaccess` enabled.
- Verify that `/` returns `200` and that each of `/acasa.html` and `/index.html` redirects once to `/`.
- Verify that `/robots.txt` allows crawling and advertises the production sitemap. Check all 30 sitemap URLs for `200` responses, self-referencing canonicals, reciprocal language alternates and any hosting-level indexing directives.
- Verify that `https://vigilent-security.ro/images/Vigilent/vigilent-social-share-v3.png` returns `200` as a 1200 × 630 PNG. Then point the production HTML tags `og:image`, `og:image:secure_url` and `twitter:image` to that URL on all 30 pages. The GitHub Pages preview currently uses its own working image URL.
- On the final HTTPS host, test both languages' quote forms with an agreed test submission. Verify inbox delivery and that the selected services and property type appear in the received request.
- Install `legacy-vigilentsecuritytehnic.htaccess` on the old domain's hosting account.
- Keep valid TLS certificates for both `www` and non-`www` versions of both domains.

## After DNS cutover

- Test redirects over HTTP and HTTPS, with and without `www`.
- Add all domain variants to Google Search Console.
- Submit `https://vigilent-security.ro/sitemap.xml`.
- Use Search Console Change of Address for `vigilentsecuritytehnic.ro` to `vigilent-security.ro`.
- Do not use Change of Address for `vigilent-security.ro`; it remains the primary domain.
- Monitor indexing, 404s, 5xx errors and redirect chains weekly during the first month.
- Keep the old domain and its redirects online for at least one year, preferably indefinitely.

## Pending business confirmation

Decide whether the training service is still offered. Create equivalent modern content before redirecting its legacy page. If permanently discontinued, return `410 Gone` instead of redirecting it to an unrelated page.
