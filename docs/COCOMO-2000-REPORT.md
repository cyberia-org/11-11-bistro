# COCOMO II.2000 & COCOMO 81 Engineering Report — `11:11 BISTRO`

- **Repository:** https://github.com/cyberia-org/11-11-bistro
- **Web Report (GitHub Pages):** https://cyberia-org.github.io/11-11-bistro/cocomo.html
- **Reference: [Google Maps listing](https://maps.app.goo.gl/ZJqyNDRULx594tyN7?g_st=ac).**************
- **Model:** COCOMO II.2000 Post-Architecture (Nominal, Classical Calibrated, AI-Tools Calibrated) & Basic COCOMO 81
- **Exchange Rate:** `85 INR = 1 USD` (loaded annual rate `$11,257.20/PM`, `152 hrs/PM`)
- **Excluded From SLOC:** `.git/`, `target/`, `pkg/`, `Cargo.lock`, `COCOMO-2000-REPORT.md`, `web/cocomo.html`, binary assets

---

## 1. Source Lines of Code (SLOC) Breakdown

| Component / Language | Files | Total Lines | Blank | Comments | SLOC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Rust (`crates/*`) | 4 | 223 | 17 | 4 | **202** |
| Web Frontend (`web/`) | 3 | 120 | 0 | 2 | **118** |
| Manifests, CI & Scripts | 3 | 66 | 6 | 0 | **60** |
| Markdown Docs | 5 | 64 | 11 | 0 | **53** |
| Other Config | 2 | 25 | 4 | 0 | **21** |
| **Code, Configs & Build Subtotal** | **10** | — | — | — | **380** |
| **All Tracked Text Total** | **17** | — | — | — | **454** |

---

## 2. COCOMO II.2000 & COCOMO 81 Estimates (USD & INR)

### A. Code, Configs & Build Only ($K = 0.380$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 0.380 | 0.87 | 132.1 | 2.37 | 0.37 | **$9,782** | **8,31,445** |
| Basic COCOMO 81 — Semi-Detached | 0.380 | 1.02 | 154.3 | 2.51 | 0.40 | **$11,426** | **9,71,244** |
| COCOMO II.2000 — Nominal | 0.380 | 1.01 | 154.2 | 3.69 | 0.28 | **$11,420** | **9,70,699** |
| COCOMO II.2000 — Classical Calibrated | 0.380 | 0.51 | 76.9 | 2.98 | 0.17 | **$5,694** | **4,83,982** |
| COCOMO II.2000 — AI-Tools Calibrated | 0.380 | 0.24 | 36.2 | 2.42 | 0.10 | **$2,681** | **2,27,912** |

### B. All Tracked Text ($K = 0.454$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 0.454 | 1.05 | 159.2 | 2.54 | 0.41 | **$11,791** | **10,02,234** |
| Basic COCOMO 81 — Semi-Detached | 0.454 | 1.24 | 188.3 | 2.69 | 0.46 | **$13,946** | **11,85,422** |
| COCOMO II.2000 — Nominal | 0.454 | 1.23 | 187.5 | 3.92 | 0.31 | **$13,888** | **11,80,486** |
| COCOMO II.2000 — Classical Calibrated | 0.454 | 0.61 | 92.3 | 3.15 | 0.19 | **$6,834** | **5,80,871** |
| COCOMO II.2000 — AI-Tools Calibrated | 0.454 | 0.28 | 43.0 | 2.54 | 0.11 | **$3,182** | **2,70,470** |

---

## 3. Executive Summary

| Key Metric | Code & Configs Only | All Tracked Text |
| :--- | ---: | ---: |
| **Codebase Size** | **380 SLOC** (`10` files) | **454 SLOC** (`17` files) |
| **COCOMO II.2000 — Nominal** | **1.01 PM** · 3.69 mo · **$11,420** (`9,70,699 INR`) | 1.23 PM · 3.92 mo · **$13,888** (`11,80,486 INR`) |
| **COCOMO II.2000 — Classical Calibrated** | **0.51 PM** · 2.98 mo · **$5,694** (`4,83,982 INR`) | 0.61 PM · 3.15 mo · **$6,834** (`5,80,871 INR`) |
| **COCOMO II.2000 — AI-Tools Calibrated** | **0.24 PM** · 2.42 mo · **$2,681** (`2,27,912 INR`) | 0.28 PM · 2.54 mo · **$3,182** (`2,70,470 INR`) |

<!-- BEGIN_BRAIN_DATA_ADDENDUM -->

---

## Antigravity Brain Data & AI Session Telemetry (`COCOMO II.2000 AI-Tools Calibrated Addendum`)

> Measured from `/home/userland/.gemini/antigravity-cli/brain` across **5** attributed AI session(s) and enriched via `gh` for `cyberia-org/11-11-bistro`.

| Metric | Value |
| :--- | ---: |
| **GitHub Repository (`gh`)** | [`cyberia-org/11-11-bistro`](https://github.com/cyberia-org/11-11-bistro) (Public, `198 KB` on GitHub) |
| **Primary Language (`gh`)** | `HTML` |
| **Attributed AI Sessions** | **5** |
| **Deduplicated Brain Data** | **0.20 MB** (`209.9 KB`) |
| **Raw Brain On-Disk Footprint** | 0.50 MB (`510.2 KB`) |
| **Estimated AI Tokens (`chars / 4`)** | **9,943** tokens |
| **Recorded Tool Calls** | 0 |
| **Brain Density (`KB / Code SLOC`)** | `0.55 KB/SLOC` (`26.2 tokens/SLOC`) |
| **Brain-to-GitHub Repo Size Ratio** | `1.06x` |
| **COCOMO II.2000 AI-Tools Calibrated Cost** | **$2,681** (`2,27,912 INR`, `0.24 PM`) |
| **Brain-Weighted Pro LLM Allocation (0.24% share)** | **$1** (`72 INR`) |

### Brain Data Category Breakdown (Deduplicated)

| Brain Category | Size (KB) | Size (MB) | Share |
| :--- | ---: | ---: | ---: |
| Transcripts (`transcript_full.jsonl`) | 80.2 KB | 0.08 MB | 38.2% |
| Steps, Tasks & Messages | 33.3 KB | 0.03 MB | 15.9% |
| Scratch Scripts (`scratch/`) | 32.5 KB | 0.03 MB | 15.5% |
| Artifacts & Media (`.md`, `.png`, `.jpg`) | 63.9 KB | 0.06 MB | 30.4% |

<!-- END_BRAIN_DATA_ADDENDUM -->
