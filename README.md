# Are You Bored Dice Roller

A static web app combining a tabletop dice roller, character sheets, saved rolls, notes, selectable themes, and the **Are You Bored?** dwarf arena mini-game.

All assets use relative paths (`./styles.css`, `./themes.css`, `./themes.js`, `./app.js`, `./arena.js`) and `#hash` navigation, so the app runs from a domain root or inside any subfolder with no build step required.

## How Browser Saves Work

Everything is saved locally in your browser using `localStorage`—there is no account system, server database, or automatic cloud sync.

### What is stored
The app uses three `localStorage` keys on the site's origin (domain):

- **`adventurers-dice-v1`** — All tabletop characters, stats, skills, saved rolls/actions, attachment metadata, and character notes.
- **`adventurers-dice-files-v1`** *(IndexedDB)* — Uploaded character files (text sheets, Word docs, PDFs, and portrait images) stored locally alongside your browser saves.
- **`adventurers-dice-theme`** — Your selected visual theme.
- **`adventurers-dice-arena-v1`** — Your **Are You Bored?** arena run, permanent rewards, Lucky Candies, Prestige Boxes, emeralds, fishing progress, clear counts, and unlocks.

### Important things to know
- **Local to one browser and device:** Saves do not transfer automatically between browsers (e.g., Chrome to Firefox) or between devices (e.g., phone to desktop).
- **Tied to the site origin:** Moving the app to a different domain (or opening it via `file://` instead of `https://`) starts with a separate empty save. Hosting in a different subfolder on the *same* domain shares the same `localStorage` keys.
- **Private / Incognito windows:** Browsers block or discard `localStorage` when a private window closes. If storage is unavailable, the app warns you and keeps changes only for the current session.
- **Clearing browser data:** Clearing cookies/site data for the site will erase all saved characters, notes, and arena progress.

### Resetting progress
- **Arena only:** Open **Are You Bored? → Testing → Hard Restart Arena** to erase all arena progress while keeping your tabletop characters, notes, and theme.
- **Everything:** Clear site data for this site in your browser settings.

## Cache-Busting Note

When updating files, keep the `?v=` version tag aligned across `index.html`, `app.js`, and `arena.js` (`arenaAssetVersion`) so browsers fetch matching CSS and JS together.
