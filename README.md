# 11:11 BISTRO

Landing page for **11:11 BISTRO** – Shop No. 9, Medical College, Mohunbagan Ave, near IQ City, Durgapur, West Bengal 713206.
[Google Maps](https://maps.app.goo.gl/ZJqyNDRULx594tyN7?g_st=ac)

Stack: Rust workspace (`bistro-core` logic + tests, `bistro-wasm` bindings) + static `web/`, deployed to `gh-pages` by GitHub Actions.

> Name, address, hours, phone, rating and photo come from the Google Maps listing. Menu categories come from the storefront sign; item names and prices are **sample content**.

```
cargo test --workspace
wasm-pack build crates/bistro-wasm --release --target web --out-dir ../../web/pkg
python3 -m http.server -d web
```
Docs: [SDD](docs/SDD.md) · [GDD](docs/GDD.md) · [SDLC](docs/SDLC.md) · [Agile sprints](docs/AGILE-SPRINTS.md) · [COCOMO II](docs/COCOMO-2000-REPORT.md)
