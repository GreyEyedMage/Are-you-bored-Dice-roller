# Project Instructions — Are You Bored Dice Roller

## Overview
This workspace contains **Are You Bored Dice Roller**, a zero-dependency static HTML/CSS/JS web app combining a tabletop dice roller, multi-character saved rolls and notes, 9 themes, and the **Are You Bored?** dwarf idle RPG.

## Working Rules
- **Do not rewrite the game from scratch.** Make targeted, minimal edits that preserve existing save compatibility (`localStorage` keys: `adventurers-dice-v1`, `adventurers-dice-theme`, `adventurers-dice-arena-v1`).
- **Keep relative paths subfolder-safe** (`./styles.css`, `./themes.css`, `./themes.js`, `./app.js`, `./arena.js`) and keep `?v=` cache-busting tags aligned across `index.html`, `app.js`, and `arena.js` (`arenaAssetVersion`).
- **Do not treat `arena-ux-blueprint.txt` as shipped functionality.** It is an internal planning doc; always verify shipped behavior directly from `index.html`, `app.js`, `arena.js`, `themes.js`, `styles.css`, and `themes.css`.

## Marketing Agent
For any marketing, store page, launch post, positioning, pricing, or conversion-audit request, read and follow **`MARKETING_AGENT.md`** in this folder. It contains the required blunt marketer persona, verified product facts, strict anti-fabrication rules, and ready-to-run workflows for itch.io, Gumroad, Reddit/Discord, and pre-launch conversion audits.
