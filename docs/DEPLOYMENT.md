# Deploying to cPanel shared hosting

Document root: `/home1/nnkhwrcw/tayyabconstructioncompany.com`

1. `git clone https://github.com/wixdesigner73-ui/tayyab-construction-v2.git` (or download the ZIP).
2. **Back up the existing document root**, and especially any existing `.htaccess`.
3. Upload the *contents* of `public_html/` into the document root (File Manager, FTP, or `rsync`). Keep `index.html` at the root.
4. `.htaccess`: if one already exists, do not blindly overwrite it. Keep any cPanel-generated PHP handler block (`# BEGIN cPanel-generated handler`) and any working HTTPS redirect, then merge in the rules from the new file (caching, compression, headers, 404, `/index.html` → `/`).
5. Contact form: it posts to `/contact-us/send.php` (PHP `mail()`). It sends to `info@tayyabconstruction.com` from `website@tayyabconstructioncompany.com`; create that mailbox in cPanel (or change `$from` in the file) so mail passes SPF/DKIM. The script needs write access to the system temp dir for rate limiting.
6. Verify: `curl -I https://tayyabconstructioncompany.com/` (200, no redirect chain), `/robots.txt`, `/sitemap_index.xml`, and a bogus URL returns the custom 404.
7. Submit `https://tayyabconstructioncompany.com/sitemap_index.xml` in Google Search Console.

Only the contents of `public_html/` belong on the server; `docs/`, `tools/`, `css-source/` and `.git` stay out of the docroot.
