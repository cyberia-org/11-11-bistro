# COCOMO II (2000) Report: 11:11 BISTRO

**Model:** COCOMO II.2000 Post-Architecture, nominal scale factors. Reference: [Google Maps listing](https://maps.app.goo.gl/ZJqyNDRULx594tyN7?g_st=ac).

## 1. Size (non-blank lines, measured)
| Module | Language | SLOC |
|---|---|---:|
| `crates/bistro-core` (6 unit tests) | Rust | 169 |
| `crates/bistro-wasm` | Rust | 17 |
| `web/` (`index.html`, `styles.css`, `app.js`) | HTML/CSS/JS | 105 |
| Cargo manifests and CI/CD workflows | TOML/YAML | 78 |
| **Total** | | **369 (0.369 KSLOC)** |

## 2. Scale factors
Sum of SF = 18.97, so E = 0.91 + 0.01 x 18.97 = **1.0997**.

## 3. Effort and schedule
- A = 2.94, C = 3.67, EAF = 0.92 (strong tooling, no runtime dependencies).
- Effort = 2.94 x 0.369^1.0997 x 0.92 = **0.90 person-months**.
- SE = 0.28 + 0.2 x (E - 0.91) = 0.3179. Schedule = 3.67 x 0.90^0.3179 = **3.55 months** (nominal).
- Average staffing = 0.25 FTE.

## 4. Summary
0.369 KSLOC, about 0.90 PM and 3.6 months nominal. Delivered in one AI-assisted sprint. COCOMO calibrates for far larger systems, so the figures are indicative only.
