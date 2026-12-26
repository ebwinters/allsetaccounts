# All Set Accounts: website

A one-page site for a small-group account security course for seniors in Seattle. It is plain HTML and CSS, with no build step and no JavaScript, and it is hosted on GitHub Pages.

| File | What it is |
| --- | --- |
| `index.html` | The home page |
| `styles.css` | All styles, including the print stylesheet |
| `thanks.html` | Shown after someone sends the call-back form |
| `404.html` | "Page not found" |
| `favicon.svg` | The padlock icon |
| `images/` | Holds the owner's photo and the share image |
| `CNAME` | The custom domain: `allsetaccounts.help` |
| `design-reference.html` | The approved design. Kept locally only (in `.gitignore`), not part of the site. |

## Preview locally

From this folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. On Windows, use `python` if `python3` is not found.

## Analytics

The site has no tracking. If you ever need visitor counts, use Cloudflare Web Analytics only. It is privacy-friendly and needs no cookie banner.
