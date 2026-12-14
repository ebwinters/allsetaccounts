# All Set Accounts: website

A one-page site for an in-home account security service for seniors in Seattle. It is plain HTML and CSS, with no build step and no JavaScript, and it is hosted on GitHub Pages.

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

---

## ⚠️ Placeholder checklist: fix all of these before launch

Every placeholder is marked in the code with a `PLACEHOLDER` comment. To find them all, run:

```sh
grep -rn "PLACEHOLDER\|YOUR NUMBER\|example.com\|FORM_ID\|your email" --include=*.html --include=CNAME .
```

- [x] **Business name.** Decided: "All Set Accounts". If it ever changes, do one find-and-replace across the project. It appears in:
  - `index.html`: `<title>`, `og:site_name`, `og:image:alt`, the JSON-LD `name`, the header and the footer (keep the header and footer the same)
  - `thanks.html` and `404.html`: `<title>`, header and footer
- [x] **Phone number.** Set to `(360) 485-0907` (`tel:+13604850907`) in `index.html`, `thanks.html`, `404.html` and the JSON-LD `telephone`.
- [x] **Email address.** Set to `ethan@allsetaccounts.help` in `index.html` (the "Or email" link and the JSON-LD `email`).
- [x] **Formspree form ID.** Set: `action="https://formspree.io/f/xaejopzw"` in `index.html`. See the call-back form section below.
- [x] **Owner's photo.** `images/ethan.jpg` (640×800, cropped from the original `images/profile.jpeg`, which the page does not use).
- [x] **Share image.** `images/og-image.png` (1200×630), showing `allsetaccounts.help`.
- [x] **Domain.** Decided: `allsetaccounts.help`. It is set in `CNAME` and in `index.html` (canonical, `og:url`, `og:image`, the JSON-LD `url` and `image`, and the form's `_next` field). You still need to buy it and point its DNS at GitHub (see below).
- [ ] **"Licensed and insured".** It appears in the About list and the footer. Only publish it once the business license and insurance are in place, as the comments in the code note.

---

## Preview locally

From this folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. On Windows, use `python` if `python3` is not found.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Pick `main` and the `/ (root)` folder, then click **Save**.
4. `CNAME` already holds `allsetaccounts.help`, so GitHub will serve the site only at that address. Until the DNS below is set up, the site will not load anywhere. To preview it at the github.io address first, empty `CNAME` and refill it later.

### Connect allsetaccounts.help with HTTPS

1. Buy `allsetaccounts.help` from any registrar that sells `.help` domains.
2. At the registrar, add these DNS records:
   - `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record: `www` → `<your-github-username>.github.io` (GitHub then sends `www.allsetaccounts.help` visitors to `allsetaccounts.help`)
3. Commit and push. `CNAME` is already set.
4. In **Settings → Pages**, enter `allsetaccounts.help` under **Custom domain** and click **Save**. GitHub checks the DNS, which can take up to a day.
5. Once the check passes, tick **Enforce HTTPS**.

`404.html` uses root paths such as `/styles.css`, so it shows correctly at any web address once the domain is live. On a temporary `username.github.io/repo/` address, that page shows without styling. The other pages are not affected.

---

## Call-back form: send submissions to your email

The form posts to Formspree and works without JavaScript. Formspree emails each submission to the address you verify: `ethan@allsetaccounts.help`.

1. Sign up at https://formspree.io using `ethan@allsetaccounts.help`, and confirm it from the email Formspree sends you.
2. Create a new form. Formspree gives you a URL like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, replace `FORM_ID` with that ID (`abcdwxyz`), then commit and push.
4. Send a test from the live site and check that it arrives in your inbox.

Every email has the subject **"Call-back request from the website"** and includes the name, phone number, email (if they gave one) and best time to call. When they give an email, Formspree sets it as the reply-to, so you can just hit Reply. Formspree quietly drops anything a bot puts in the hidden `_gotcha` field.

### Keep them organized in Gmail

1. In Gmail, search for `from:formspree.io` (or for the subject line above).
2. Click the search options icon, then **Create filter**.
3. Tick **Apply the label**, choose **New label…**, and name it `Call-backs`.
4. Tick **Star it**, and also tick **Never send it to Spam**.
5. Click **Create filter**.

### Plan limits: important

- **Free plan:** 50 submissions a month. After someone sends the form, they see **Formspree's own** "thanks" page instead of `thanks.html`.
- **To show `thanks.html`:** a paid Formspree plan (Personal or higher) is needed. In the form's **Settings**, set the redirect URL to `https://allsetaccounts.help/thanks.html`. The form already sends a `_next` field with that address.
- **Free option that does show `thanks.html`:** Web3Forms (https://web3forms.com) is free, emails any address including Gmail, and supports redirects. To switch:
  1. Get an access key at web3forms.com using `ethan@allsetaccounts.help`.
  2. In `index.html`, change the form's `action` to `https://api.web3forms.com/submit`.
  3. Replace the two hidden fields (`_subject` and `_next`) with:
     ```html
     <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
     <input type="hidden" name="subject" value="Call-back request from the website">
     <input type="hidden" name="redirect" value="https://allsetaccounts.help/thanks.html">
     ```
  4. Rename the spam trap from `_gotcha` to `botcheck`. Its input should be `<input type="checkbox" name="botcheck" ...>` inside the hidden `.honeypot` div.
  5. In the Gmail filter, use `from:web3forms.com` instead.

---

## Analytics

The site has no tracking. If you ever need visitor counts, use Cloudflare Web Analytics only. It is privacy-friendly and needs no cookie banner.

## Pre-launch checks

- Lighthouse (Chrome DevTools → Lighthouse) on mobile and desktop: Accessibility, Best Practices and SEO should each score 95 or more.
- Check the page at widths of 375px, 768px and 1280px, and with browser zoom at 200%. Nothing should scroll sideways.
- Validate the HTML at https://validator.w3.org/.
- Print preview: the page should be black and white, with no form and the phone number shown in full.
- Work through the placeholder checklist above.
