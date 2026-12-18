# Software Design Document (SDD): 11:11 BISTRO

## 1. Purpose and scope
A single-page, mobile-first landing page for **11:11 BISTRO**, a bistro and café at Shop No. 9, Medical College, Mohunbagan Ave, near IQ City, Durgapur, West Bengal 713206.

## 2. Data sources
| Data | Source |
|---|---|
| Name, category, address, plus code, hours (11 AM - 10 PM), phone (062942 43898), rating (4.8), photo | Google Maps listing |
| Menu categories | Storefront sign in the Maps photo (sandwich, burger, momo, pizza, mocktail, café). Item names and prices are **sample content**. To be replaced with real data. |

## 3. Architecture
```
web/ (HTML+CSS+JS) --imports--> web/pkg (wasm-bindgen) --calls--> bistro-wasm --uses--> bistro-core
```
- **bistro-core**: pure Rust, no dependencies. It holds listing constants, `MENU`, `by_category`, `order_total` and `menu_json`. It has unit tests.
- **bistro-wasm**: thin `#[wasm_bindgen]` wrappers (`menu_json`, `order_total`, `address`, `phone`).
- **web/**: static page. `app.js` loads the WASM and falls back to an embedded JS menu if loading fails.
- **CI** (`ci.yml`): fmt, clippy `-D warnings`, tests, wasm32 check. **Deploy** (`pages.yml`): `wasm-pack` build, then publish `web/` to `gh-pages`.

## 4. UI design
Sections: hero (photo, rating), menu (category tabs, add-to-estimate, total), about, visit (hours, phone, plus code, Maps button). The layout is a single column, responsive, with a dark warm theme.

## 5. Quality attributes
Mobile friendly (viewport meta, fluid type, tap-sized controls). Accessible (alt text, tab roles). No third-party runtime dependencies. Order total is an estimate only.

## 6. Risks
Sample menu may be mistaken for real prices (mitigated by on-page notice). Hours come from Maps and may change.
