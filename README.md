# aerin portfolio

Freelance portfolio for Aryan (aerin). A 3D armour mask opens to show the photo, and a power core comes apart to explain the services.

Plain HTML and CSS, with Three.js for the 3D. Open `index.html`, or host the folder anywhere (GitHub Pages works as is).

## Change things

| What | Where |
|---|---|
| Text, projects, links | `index.html` |
| WhatsApp number and email used by the form | `ME` near the top of `src/main.js` |
| Colours | `:root` in `assets/css/style.css` for the page, `PAINTS` in `src/stage.js` for the 3D |
| The masks | `src/armour.js` (red), `src/panther.js` (black), `src/head.js` (shared) |
| The power core | `src/core.js` |

After editing anything in `src/`, rebuild:

```bash
npm install
npm run build
```
