# Pankaj Maddheshiya — Portfolio

[![Live Site](https://img.shields.io/badge/live-pankaj425.github.io%2Fportfolio-2dd4bf?style=for-the-badge)](https://pankaj425.github.io/portfolio/)
[![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-181717?style=for-the-badge&logo=github)](https://pages.github.com/)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JavaScript-f7df1e?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

A recruiter-focused portfolio for **Pankaj Maddheshiya** (B.Tech CSE, Galgotias University), built to communicate backend/full-stack and applied AI/ML work clearly and credibly.

Built with plain HTML, CSS and vanilla JavaScript. No framework, no build step — deploys directly to GitHub Pages.

**Live site:** https://pankaj425.github.io/portfolio/

<!-- TODO: add a real screenshot/GIF of the site here -->
<!-- ![Portfolio preview](assets/preview.png) -->

## Highlights

- **Outcome-first hero** with a clear value proposition, proof strip (SIH 2025, internships, CGPA, projects) and direct CTAs.
- **Project case studies** (problem, solution, role, features, challenge/approach, stack, links) with category filters.
- **Featured flagship projects** (RecoveryAI, OrderFlow-AI) with inline SVG architecture/flow diagrams and screenshot placeholders.
- **Live GitHub data** (stars, language, last updated) via the GitHub REST API, with cached/static fallback when rate-limited or offline.
- **Direct-to-inbox contact form** using Web3Forms (`fetch()` JSON, no page reload). Includes validation, honeypot, time-on-page check, rate limit, loading/success/error states, and a mail fallback.
- **Dark/light theme** (dark default) with persistent toggle.
- **Accessible & responsive**: semantic landmarks, skip link, keyboard navigation, visible focus rings, ARIA status messages, reduced-motion support, no horizontal overflow (320px–1920px).
- **SEO ready**: meta/OG/Twitter tags, canonical URL, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, `404.html`.

## Project structure

```text
portfolio/
├── index.html          # Semantic page structure and content shells
├── app.css             # Design system (tokens) + responsive styles
├── script.js           # CONFIG + SITE_DATA + rendering/interactions
├── favicon.svg
├── 404.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── Pankaj_Maddheshiya_Resume.pdf
    ├── profile.jpg
    └── og-image.jpg
```

## Run locally

Open `index.html` directly, or serve the folder (recommended for fetch/font behavior):

```bash
npx serve .
```

## Contact form setup (Web3Forms)

The form sends messages directly to `maddheshiyap181@gmail.com` using [Web3Forms](https://web3forms.com). No backend required; works on GitHub Pages.

1. Go to https://web3forms.com, enter your email, and receive your **access key**.
2. Open `script.js` and paste the key into the config constant at the top:

   ```js
   const FORM_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";
   ```

3. Deploy and run the manual test (below).

**How it works:** the form submits via `fetch()` (JSON) to `https://api.web3forms.com/submit`. The visitor's email is set as `replyto`, and the subject is set to `Portfolio contact: <name>` so you can reply from Gmail.  
**Spam/abuse protection:** hidden honeypot (`botcheck`), minimum time-on-page check, client-side rate limit (1 submit / 30s via `sessionStorage`).  
**Safety:** the access key is intended for client-side use. Do not add secrets. GitHub API data is rendered with escaped text (no unsafe HTML from API).

### Manual test procedure (contact form)

1. Paste your real Web3Forms access key in `script.js` (`FORM_ACCESS_KEY`).
2. Serve locally (`npx serve .`) or open the deployed site.
3. Fill in a valid name, email, optional subject, and a message (10+ chars). Submit.
4. Confirm the button shows a loading state, then a success message appears and the form resets.
5. Check `maddheshiyap181@gmail.com` inbox (and Spam the first time) for the message.
6. Reply from Gmail and confirm the reply goes to the visitor's email (reply-to).
7. Validation checks: empty required field, invalid email, message < 10 chars show inline errors.
8. Rate limit: submit twice within 30 seconds — the second should show a wait message.
9. Failure fallback: temporarily set an invalid key or go offline — the form should show an error and the “email me directly / copy email” fallback.

## Customizing content

Most content is data-driven. Edit the `SITE_DATA` object at the top of `script.js`:

- **Owner/contact/links:** `SITE_DATA.owner`
- **Hero proof strip:** `SITE_DATA.proof`
- **About / facts / currently building-learning:** `SITE_DATA.about`
- **Skills (Strong/Comfortable/Learning):** `SITE_DATA.skills`
- **Projects (case studies, links, TODO screenshots):** `SITE_DATA.projects`
- **Experience / education / achievements / certifications:** corresponding arrays
- **Colors/spacing/type:** CSS custom properties at the top of `app.css`

## Deploy (GitHub Pages)

```bash
git add .
git commit -m "Upgrade portfolio: case studies, Web3Forms contact, SEO/a11y polish"
git push origin main
```

Then in GitHub: **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Content TODOs (owner action)

- [ ] Paste Web3Forms access key into `script.js` (`FORM_ACCESS_KEY`).
- [ ] Add real project screenshots (`assets/projects/recoveryai.webp`, `orderflow.webp`, `chatapp.webp`, `carrental.webp`) and set `image` paths in `SITE_DATA.projects`.
- [ ] Add RecoveryAI live demo URL if deployed (`SITE_DATA.projects`).
- [ ] Add Car Rental public repo URL if published (or keep “source on request”).
- [ ] Add certification credential URLs (GUVI/HCL, Oracle, NPTEL) in `SITE_DATA.certifications`.
- [ ] Confirm “Currently learning” text in `SITE_DATA.about`.
- [ ] (Optional) Add real project metrics only if you can verify them.
- [ ] Replace OG image with a fresh portfolio screenshot (`assets/og-image.jpg`).

## Quality notes

- No invented metrics, links, testimonials, or credentials.
- Phone number is hidden behind click-to-reveal (not plain text).
- External links use `rel="noopener noreferrer"`.
- GitHub API responses are rendered safely (escaped text).
- Respects `prefers-reduced-motion`.

## Contact

- **Email:** maddheshiyap181@gmail.com
- **LinkedIn:** [pankaj-maddheshiya](https://www.linkedin.com/in/pankaj-maddheshiya/)
- **GitHub:** [@pankaj425](https://github.com/pankaj425)
- **Portfolio:** https://pankaj425.github.io/portfolio/

## License

Released under the [MIT License](LICENSE). Personal content (photo, resume, text) is not licensed for reuse. Code/structure may be used as inspiration.
