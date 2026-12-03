# Siddi Vinayaka Traders — website

Wholesale packaged drinking water and cold drinks, sold by the full case, from a warehouse in Kothakota (Wanaparthy District, Telangana). Delivery within 20 km. Live domain: https://siddivinayakatraders.in/ (hosted on Netlify).

This README is the handover for anyone, human or agent, picking the work up. Read "Current state" and "Rules" before changing anything.

## Current state

- The redesign is built and committed, but **no look has been chosen and nothing here has been confirmed as deployed**. Whether this repository is connected to the Netlify site is unknown; check before assuming a push is harmless.
- Two looks share the root files and are switched at runtime: **Hatke** (default) and **Classy**. A third, earlier look is kept as a frozen copy in `looks/first-redesign/`.
- The site that was live before the redesign is kept in `looks/original/index.html` as the reference for content and behaviour.
- The owner's brief: this is a marketing website, so the home page must show what is sold at first sight, and a visitor must be able to order or get a quote easily. Ordering lives on its own page.

## What the site does

There are no prices and no backend. A visitor builds a list of cases, adds a name and town, and the site opens WhatsApp with a ready-written message to the business number. The business replies with rates and a delivery time.

- **Home (`index.html`)**: headline, then every brand and size on the first screen as tappable buttons (one tap adds one case), "Order by the case" and "Get a quote on WhatsApp", who we supply, how ordering works, delivery area with map, closing call to action.
- **Order (`order.html`)**: catalogue with a stepper per size and filters, a shop restock bundle, and a function planner (guest-count slider that scales a wedding mix).
- **Both pages**: sticky order bar with the case count, an order sheet (list, name, buyer type, town, when needed) that sends to WhatsApp, an English/Telugu switch, and a cart that persists between pages and visits.

## Files

| File | Lines | Contents |
|---|---|---|
| `index.html` | ~160 | Home page markup. Text comes from `app.js` via `data-t` keys. |
| `order.html` | ~130 | Order page markup. Shares header, footer, order bar and order sheet with home. |
| `styles.css` | ~450 | Base styles first, then the looks. See "Looks". |
| `app.js` | ~250 | Data, text, cart, rendering, events. One file, no modules, no dependencies. |
| `looks/first-redesign/` | | Frozen copy of the first redesign (navy and cream, bottle shelf hero). Self-contained; not kept in sync. |
| `looks/original/index.html` | | The pre-redesign site (Tailwind via CDN). Reference only. |

No build step, no package manager, no tests. Fonts load from Google Fonts (Anek Telugu variable with width axis, Young Serif, Noto Serif Telugu). The map is an OpenStreetMap iframe.

## `app.js` map

| Where | What |
|---|---|
| `BUSINESS` (top) | Name, WhatsApp number (`917601047362`), display phone, coordinates, delivery towns. |
| `PRODUCTS` | Six brands, four sizes each: `id`, `type` (`water` / `cold-drink`), `name`, `short` (crate label), colours (`tint`, `ink`, `body`, `cap`), `sizes[{code, vol, pack, event}]`. |
| `MIX_PER_300` | Function planner: cases per 300 guests. `mixFor(guests)` scales it linearly, minimum 1 case per line. |
| `RESTOCK` | The 18-case shop restock bundle. |
| `T` | All visible text, `T.en` and `T.te`. Some values are functions (plurals). Missing Telugu keys fall back to English. |
| `cart` | Object keyed `"<productId>::<sizeCode>"` to a quantity. |
| `setQty(key, qty, opts)` | The only way to change the cart. Clamps 0 to 999, saves, and updates every control showing that key (`[data-ctl]`, `[data-quick]`), the brand badge and the order bar. |
| `renderHero()` | Home hero. Draws the crate (Hatke) or the supply list (Classy) into `#matrix`. |
| `renderGrid()` | Order page catalogue into `#grid`. |
| `renderMix()` | Function planner. |
| `message()` | Builds the WhatsApp order text. `validate()` requires a name, a town and at least one case. |
| `applyLang()` | Re-renders everything; called on load and on any language or look change. |

Both pages load the same script, so every lookup of a page-specific element is guarded (`if(!$("grid")) return`, `on(id, ...)`). Keep that pattern when adding features.

Local storage keys (all optional, wrapped in try/catch): `svt.cart`, `svt.lang`, `svt.look`, `svt.buyer` (name, type, town), `svt.last` (last sent order, powers "Repeat my last order").

## Looks

The look is an attribute on `<html>`: `data-look="hatke"` or `data-look="classy"`. A small inline script in each page's `<head>` sets it before first paint from `?look=` or `svt.look`, defaulting to `hatke`.

In `styles.css`:

- Everything above the `LOOKS` banner is the base layer and uses custom properties (`--paper`, `--card`, `--ink`, `--line`, `--blue`, `--sun`, `--r`, ...).
- `html[data-look=hatke]` and `html[data-look=classy]` blocks redefine those properties and then override specific components.
- The hero differs structurally as well as visually: `.crate` / `.q.cap` (Hatke) and `.ledger` / `.q.sz` (Classy), both produced by `renderHero()`.

| Look | Idea | Signature |
|---|---|---|
| Hatke | Bottle crate and hand-painted shop signboard | Enamel yellow ground, thick black outlines, condensed capital headings, red crate of 24 caps (6 brands by 4 sizes) |
| Classy | A trader's letterhead | Ivory paper, bottle-green ink, brass accent, serif headings, hairline rules, supply list with size buttons |
| First redesign | Clean wholesale catalogue | Navy and cream, drawn bottle shelf, brand tiles (frozen in `looks/first-redesign/`) |

The footer "Preview look" switch exists only so the owner can compare.

## How to run and check

Open `index.html` in a browser; no server is needed. To check a change:

1. Home, both looks (`?look=hatke`, `?look=classy`), at 390 px and at desktop width. Nothing should scroll sideways.
2. Tap sizes in the hero: the count badge and the order bar update. Go to `order.html`: the same cart is there.
3. Order page: Add, plus/minus, typing a quantity, filters, restock bundle, planner slider and "Add this mix".
4. Order sheet: sending with an empty name or town shows the field errors; with both filled it opens `https://wa.me/917601047362?text=...` containing every line.
5. Switch to Telugu and repeat the sideways-scroll check.
6. `node --check app.js`.

## Open items

1. **Choose a look** (owner decision). Then delete the footer switch (`.looks` markup and CSS, the `[data-look-set]` handler), the head script's switching logic, and the unused look's CSS block and hero branch.
2. **Telugu review.** The Telugu text in `T.te` was machine-written and has not been read by a native speaker.
3. **Logo.** The header shows a placeholder water-drop mark. No logo file has been supplied.
4. **Product photos.** None exist. Bottles are plain drawings; brand names appear as text only. Do not add brand logos or artwork copied from the manufacturers.
5. **Telugu headings in Hatke** look plainer than the English ones, because condensed capitals do not apply to Telugu script.
6. **Not yet checked:** tablet widths, the Classy order page in detail, real phones, and a real WhatsApp send.
7. **Deployment** is not set up from this repository as far as is known.

Deliberate differences from the original site: the pack-size table, the live message preview and the "best used for" text were removed; the WhatsApp message wording changed slightly but carries the same fields; the town field is free text with suggestions rather than a dropdown.

## Rules

- Do not deploy to, or overwrite, the live domain without the owner's explicit go-ahead.
- Keep the WhatsApp number, phone number, coordinates and town list exactly as in `BUSINESS` unless the owner gives new ones.
- Do not invent facts: no prices, offers, customer names, years in business or delivery promises that the owner has not stated.
- Every visible string goes through `T` with both `en` and `te` entries. No hard-coded text in markup or render functions.
- Stay dependency-free and build-free. The buyers are shop owners on mid-range phones and patchy networks: keep pages light, tap targets at least 44 px, and the primary action reachable with a thumb.
- Change the cart only through `setQty`.
- Motion: animate transform and opacity, keep it short, and keep the `prefers-reduced-motion` block working.
- Commits: plain descriptive messages, no AI attribution lines.
