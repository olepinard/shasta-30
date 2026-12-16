# Kemp, Quin & Octave Turn 30 — RSVP site

The live invite + RSVP site for the Memorial Day Weekend 2027 Shasta Lake houseboat party.

- **Live site:** https://kempquinoctave.com
- **Repo:** https://github.com/olepinard/shasta-30 (public)
- **Host:** Netlify (project `mellifluous-vacherin-67edc7`) — auto-deploys from this repo's `main` branch. The domain is managed inside Netlify, so there's no external DNS to touch.

## How updates go live (the important part)

**Every push to `main` on GitHub automatically redeploys the live site.** No manual uploads to Netlify.

```bash
git add -A
git commit -m "describe your change"
git push
```

Within ~1 minute, kempquinoctave.com shows the change. You can watch the build under Netlify → **Deploys**.

## Files

- `index.html` — the homepage: the formal RSVP form, then Venmo / PayPal payment buttons. Plain HTML, edit it directly. The price, Venmo handle and PayPal email are at the top of its script (the dollar amounts in the intro text and ticket options are separate).
- `assets/rsvp/` — photo and fonts for the homepage.
- `details.html` — the original invite and FAQ, now info only: no RSVP form, just a link back to the homepage (photos, fonts, and logic all inlined). It's a **compiled bundle** exported from Claude Design. The visible page HTML lives inside the `<script type="__bundler/template">` block as a JSON-escaped string.
- `apps-script.gs` — a copy of the Google Apps Script that writes submissions to the Google Sheet: homepage RSVPs go to the "Formal RSVPs" tab. (The "RSVPs" tab holds the earlier "I'm Interested" sign-ups from the old homepage.) **Pushing does not update it**: paste it into the Sheet's Extensions → Apps Script, then Deploy → Manage deployments → Edit → New version.
- `netlify.toml` — Netlify config (no build step; publish directory is the repo root).

The RSVP form POSTs (`no-cors`, form-encoded) to the Apps Script endpoint, sending `type=formal` plus `name`, `phone`, `spots`, `amount`, `help`.

## Editing the details page

**Big design/content changes** — edit in Claude Design and re-export `details.html`, then commit + push the new file. This is the cleanest path because `details.html` is a compiled bundle.

**Small text/style tweaks** — you *can* edit directly inside the `__bundler/template` string in `details.html`: find the text, change it, and keep the surrounding JSON escaping (`\"`, `/`, `\n`) intact. **Always preview locally first** by opening `details.html` in a browser before pushing.

## For collaborators (friends)

The repo is public, so anyone can view it. Two ways to contribute:

- **With push access** — ask Octave to add you as a collaborator (repo → Settings → Collaborators). Then:
  ```bash
  git clone https://github.com/olepinard/shasta-30.git
  cd shasta-30
  # make your edit
  git add -A && git commit -m "my change" && git push
  ```
  Your push to `main` auto-deploys.

- **Without push access** — fork the repo, make changes, and open a pull request. Once it's merged into `main`, it deploys.

## Notes

- Hosting is Netlify's free plan. The repo is **public** so there's no contributor limit (private repos on the free plan only allow one contributor).
- To change who can push, manage collaborators on GitHub; to change deploy/domain settings, use the Netlify dashboard.
