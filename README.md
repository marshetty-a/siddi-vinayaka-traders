# Siddi Vinayaka Traders — website

Wholesale drinking water and cold drinks by the case, Kothakota (Wanaparthy District, Telangana).
Live site: https://siddivinayakatraders.in/

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or upload the files to any static host.

## Pages

| File | What it is |
|---|---|
| `index.html` | Marketing home page. The first screen lists every brand and size and lets a visitor add cases straight away. |
| `order.html` | Order page: full catalogue, function planner (guest count to suggested cases), shop restock bundle. |
| `styles.css` | All styles, including both looks. |
| `app.js` | Business details, product list, cart, English/Telugu text, WhatsApp message. |

## Looks

| Look | Where | How to see it |
|---|---|---|
| Hatke (bottle crate and painted signboard) | root | `index.html` (default) or `index.html?look=hatke` |
| Classy (trader's letterhead) | root | `index.html?look=classy`, or the "Preview look" buttons in the footer |
| First redesign (navy and cream, bottle shelf) | `looks/first-redesign/` | open `looks/first-redesign/index.html` |

`looks/original/index.html` is the site as it was before the redesign, kept for reference.

The footer "Preview look" switch is for comparing only. Once a look is chosen, remove the switch and the other look's rules from `styles.css`.

## Editing business details

Everything is at the top of `app.js`:

- `BUSINESS`: name, WhatsApp number, phone text, map coordinates, delivery towns.
- `PRODUCTS`: brands, sizes and case counts.
- `MIX_PER_300`: the function planner's cases per 300 guests.
- `RESTOCK`: the shop restock bundle.
- `T`: English and Telugu text.

## Before going live

- Have a native speaker read the Telugu text.
- Replace the placeholder water-drop mark with the real logo.
- Test "Send order on WhatsApp" on a phone.
