# Production launch checklist for vigilentsecurity.ro

## Before launch

- Upload the site's `.htaccess`, HTML, JavaScript and sitemap together to the `vigilentsecurity.ro` document root. Keep the `.html` filenames on disk so the server can serve the extensionless URLs. If uploading in stages, upload `.htaccess` before publishing links to those URLs.
- Confirm valid HTTPS certificates on both hostnames. Check that the bare HTTPS hostname serves `/` and `/contact` directly. Verify that `/acasa.html` and `/index.html` on all HTTP and HTTPS variants redirect to `https://vigilentsecurity.ro/`, and that `/contact.html?services=Control%20acces#solicitare` reaches the canonical contact page with the service selection and form anchor intact.
- If an HTTP request first redirects to the HTTPS version of the same host and path after deployment, turn off the duplicate **Force HTTPS** redirect in Hostinger's SSL settings. Keep the SSL certificates active and verify that `.htaccess` sends HTTP and www requests directly to their canonical HTTPS URL.
- Verify that `/robots.txt` allows crawling and advertises the production sitemap. Check all 30 sitemap URLs for `200` responses, self-referencing canonicals, reciprocal language alternates and any hosting-level indexing directives.
- Verify that `https://vigilentsecurity.ro/images/Vigilent/vigilent-social-share-v3.png` returns `200` as a 1200 × 630 PNG.
- On the final HTTPS host, test both languages' quote forms with an agreed test submission. Verify inbox delivery and that the selected services and property type appear in the received request.

## After launch

- Verify the `vigilentsecurity.ro` domain in Google Search Console and submit `https://vigilentsecurity.ro/sitemap.xml`.
- Monitor indexing, 404s and 5xx errors weekly during the first month.
