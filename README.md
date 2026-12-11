# Nashita — Creative Developer Portfolio

A responsive, static personal portfolio with an editorial dark aesthetic, acid-lime accents, subtle violet details, glass-inspired artwork, reveal transitions, magnetic hover interactions, and live GitHub repository loading.

## Run locally
1. Unzip the folder.
2. Open `index.html` in a browser. For best results, use a local server:
   - VS Code: install/use Live Server and open `index.html`.
   - Or run `python3 -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Personalize before publishing
Open `index.html` and update:
- `YOUR_EMAIL@example.com` with your real email.
- `YOUR-LINKEDIN-USERNAME` with your LinkedIn profile slug.
- About, education, experience and any skill details that need correction.

The GitHub project section reads public repositories from `Nashita522` automatically using the GitHub public API. Update `GITHUB_USER` in `script.js` if your GitHub username changes. GitHub API rate limits can temporarily prevent the project list from loading; the direct GitHub link remains available.

## Add your CV
Put your latest PDF in `assets/` and name it exactly:
`Nashita-CV.pdf`

The Download CV link is already wired to that file.

## Publish with GitHub Pages
1. Create a new GitHub repository, e.g. `nashita-portfolio`.
2. Upload the contents of this folder (not the ZIP itself).
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. Your site will be published at the GitHub Pages URL shown there.

## Notes
- The email and LinkedIn are placeholders and must be replaced before sharing publicly.
- The glass-break treatment is a restrained visual transition, not a heavy full-screen physics simulation, to keep the site lightweight.
- Motion is reduced automatically for visitors who prefer reduced motion.
