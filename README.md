# Sanket Joshi’s product portfolio

Phase 1 is a static, single-page portfolio. Open `index.html` directly, or serve the repository from a local HTTP server.

```sh
python3 -m http.server 3000
```

Open `http://localhost:3000/`. The site uses HTML, CSS and vanilla JavaScript with local fonts. There is no installation or build step.

## Edit the site

- Update section copy, metrics, and supplied links in `index.html`. Review `CONTENT.md` before changing claims.
- Update the visual tokens and responsive layout in `assets/styles.css`.
- Set `linkedInUrl` in `assets/site.js` after the owner supplies the verified URL. The menu and LinkedIn configuration are the only JavaScript behaviors.
- See `DESIGN.md` for layout rationale and `ACCEPTANCE_CRITERIA.md` for review checks.

## GitHub Pages

The repository root is the site root. Assets use relative paths and `.nojekyll` requests direct static serving. The checkout has no configured remote. After owner review and approval, configure the intended GitHub repository and Pages publishing source separately.
