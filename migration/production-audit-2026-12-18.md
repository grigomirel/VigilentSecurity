# Vigilent Security production audit

18 December 2026 · https://vigilentsecurity.ro

Both hostnames served the site over valid HTTPS. All 30 pages in the live sitemap loaded directly and identified themselves as canonical. The highest-value outstanding check is delivery of a quote request to the company inbox.

## Follow-up priorities

| Priority | Finding | Action and acceptance check |
|---|---|---|
| Before relying on the forms for leads | Both language versions handled simulated EmailJS success and failure. Production delivery and recipient routing remain unverified. | Arrange one identifiable test in each language with the inbox owner. Confirm receipt, reply details, property type and selected services. Verify the destination is fixed in the EmailJS template because the HTML also supplies a recipient field. |
| Next upload | All 30 live pages reference the GitHub Pages image in their social tags. The branded PNG already returns 200 on the production domain. | Upload the prepared HTML files. Check that the Open Graph and Twitter image URLs on both homepages use the production host, then verify a fresh link preview. |
| Performance | A fresh Chrome session transferred about 1.72 MB of subresources on the mobile homepage and 2.12 MB on desktop. Mobile contact pages used about 0.11 MB. | Review the homepage image requests first. Defer offscreen carousel images where possible and retest the first visible image and slide transitions on a throttled mobile connection. |
| Optional host consolidation | Both HTTPS hosts serve content. HTTP upgrades to HTTPS on the requested host. The site already declares the bare host as canonical. | If one visible address is preferred, redirect only the site's own www hostname to the bare hostname. Check that a deep link retains its path and query in a single permanent redirect. |

## Evidence from the live site

| Area | Result |
|---|---|
| DNS and TLS | Both names connected to 217.65.157.120, negotiated TLS 1.3 and passed certificate verification. The certificates presented expire 18 March 2027. |
| Routing | Both HTTP variants reached HTTPS. A contact-page query survived the upgrade. The two Romanian homepage aliases reached the root. A deliberately nonexistent page returned HTTP 404. |
| Crawl and indexing signals | The live robots.txt allows crawling and advertises the sitemap. All 30 listed URLs returned 200 directly, with self-referencing canonicals, distinct titles and descriptions, and no observed noindex directive. Actual Google indexing requires Search Console verification. |
| Bilingual discovery | Each page supplied Romanian, English and default language links. The HTML and sitemap agreed, the links were reciprocal and the default selected Romanian. |
| Links and metadata | All 76 additional same-site URLs collected from HTML href and src attributes loaded. All 72 fragment references checked against sitemap pages had matching IDs. Every page had one H1, parseable JSON-LD and a matching Open Graph page URL. JSON parsing alone does not establish rich-result eligibility. |
| Accessibility and interaction | Chrome at 390 px covered the Romanian homepage, both contact forms and the Romanian barriers page. At 1440 px it covered the Romanian homepage and English contact form. All six runs had no horizontal overflow or observed browser console errors. The mobile menu opened and Escape closed it. axe-core 4.10.3 reported zero violations under the selected WCAG 2/2.1 A/AA rules on these samples. Manual screen-reader, contrast-in-all-states and full keyboard journey testing remain open. |
| Quote forms | Both forms required a service and a contact method. Each issued a request in the simulated valid case, displayed a localized success message and revealed fallback contact options on simulated failure. All four test POSTs were intercepted in the browser. |
| Delivery performance | Compressed HTML ranged from 3,821 to 7,704 bytes. Across the six fresh, unthrottled Chrome samples the load event occurred in 334–583 ms. The largest directly referenced asset measured 396,612 bytes. These measurements describe this connection; field Core Web Vitals require real-user data. |
| Security and caching | The homepage sent CSP, HSTS with includeSubDomains, frame denial, MIME sniffing protection, a referrer policy and permissions restrictions. HTML used no-cache and gzip. The versioned production social PNG used one-year immutable caching. This was a passive review of public responses and browser behavior. |

## Verification boundaries

The audit used the public website and the local launch files. Search Console coverage, field performance, hosting backups and restore capability, certificate renewal settings, mail-provider configuration and inbox receipt require access to their respective accounts. Hosting and application configuration were not modified during the audit.
