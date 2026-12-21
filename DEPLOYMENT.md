# Deployment and DNS handoff

This site is configured for GitHub Pages and the custom domain `anusuman.com.np`.
The workflow builds the static `dist/` output on pushes to `main` and can also be
started manually from the repository's Actions tab. It uses Node.js 24 and the
committed npm lockfile; no deployment secrets are required.

## Enable GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Merge or push the workflow to `main`, then confirm the **Deploy to GitHub
   Pages** workflow completes successfully.
4. In **Settings → Pages → Custom domain**, enter `anusuman.com.np` and save.
   The build already includes `public/CNAME`.

## Configure DNS

At the DNS provider authoritative for `anusuman.com.np`, set these records. Use
`@` (or the provider's apex notation) for the root domain.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `pokharelanusuman.github.io` |

Remove conflicting apex A/AAAA records and conflicting `www` records, but keep
unrelated records such as MX and verification TXT records. Do not change
nameservers unless you are intentionally moving DNS hosting. If using a DNS
proxy, disable proxying while GitHub verifies the domain and provisions HTTPS.

Check DNS propagation with:

```sh
dig +short anusuman.com.np A
dig +short anusuman.com.np AAAA
dig +short www.anusuman.com.np CNAME
```

## Verify HTTPS and URLs

After DNS propagates and GitHub Pages provisions its certificate, enable
**Enforce HTTPS** in **Settings → Pages**. Confirm that
`https://anusuman.com.np`, `https://www.anusuman.com.np`,
`https://anusuman.com.np/sitemap.xml`, and `https://anusuman.com.np/rss.xml`
load over HTTPS. GitHub Pages should redirect the alternate `www` hostname to
the configured apex domain.
