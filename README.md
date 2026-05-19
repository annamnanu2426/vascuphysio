# VascuPhysio — Varicose Veins Physiotherapy Assessment Platform

## Project Overview
- **Name**: VascuPhysio
- **Version**: 4.0 Rev
- **Institution**: SVIMS — Sri Venkateswara Institute of Medical Sciences, Tirupati
- **Framework Source**: Faithfully digitized from the SVIMS Varicose Veins Physiotherapy Assessment PDF (173 pages)
- **Goal**: Complete clinical digital transformation of the evidence-based varicose veins physiotherapy assessment framework

---

## Live Application URL
**Development**: https://3000-irsuyr9i3oqrr1wlzdrl3-583b4d74.sandbox.novita.ai

---

## Features Implemented

### Assessment Sections (All 18 Sections)
| Section | Description |
|---------|-------------|
| S1 | Patient Demographics & Identification (UHID, OPD/IPD, Occupational Profile, Anthropometry) |
| S2 | Subjective Assessment — Chief Complaints, HPI, Venous Symptom Analysis, Obstetric History |
| S3 | Medical Screening — Wells DVT Score, ABPI Table, Red Flag Screen, Caprini Risk |
| S4 | Objective Examination — Inspection, Palpation, Edema Grading, Girth Measurements, Vein Mapping, CEAP |
| S5 | ROM & MMT — Goniometry (13 movements), Oxford MMT, Heel-Rise, Calf Pump, FPI-6 |
| S6 | Functional Assessment — 6MWT, TUG, 5×STS, Borg Scales |
| S7 | Duplex Ultrasound — SFJ/SSJ, GSV/SSV, Deep veins, Air Plethysmography |
| S8 | Special Tests — Trendelenburg, Perthes, Schwartz, Pratt, Fegan, Homan's, Moses', Morrissey's |
| S9 | Standardized Scores — VCSS, AVVQ, CIVIQ-20, LEFS, HADS, PSQI, TSK-17 |
| S10 | Wound Assessment — PUSH Tool 3.0, Bates-Jensen BJWAT |
| S11 | Compression Therapy Assessment — RAL Class, Donning, Compliance |
| S12 | ICF Framework — Body Functions, Activity Limitations, Environmental/Personal Factors |
| S13 | Clinical Reasoning — Mechanism, Differential Diagnosis, Prognosis |
| S14 | SMART Goal Setting — Short-term, Long-term, Patient Goals |
| S15 | Management Plan — Treatment Modalities, HEP, Referral |
| S16 | Follow-up Tracking — Timeline, Serial Outcome Table |
| S17 | SOAP Documentation — Auto-generate + manual edit |

### Auto-Calculation Engines
- **BMI** — from height/weight
- **VCSS** — 10 attributes × 0–3 = max 30
- **AVVQ** — weighted scoring 0–100
- **CIVIQ-20 GIS** — formula: (raw − 20) / 80 × 100
- **LEFS** — 20 items × 0–4 = max 80
- **Wells DVT Score** — 10 items with −2 to +1 scoring
- **CEAP** — C, E, A, P classification

### Clinical Features
- Red flag alerts with pulse animation
- ABPI interpretation table (>1.3 to <0.5)
- Pitting edema grading (+1 to +4 with descriptions)
- Venous segment mapping (Superficial/Perforator/Deep)
- Girth measurements with auto-difference calculation

### Platform Features
- Patient database with localStorage persistence
- Search & filter by name, UHID, CEAP class
- Auto-save every 30 seconds
- Dark/light mode toggle
- PDF export via jsPDF
- JSON data export
- SOAP notes auto-generator
- Print report
- PWA with service worker (offline support)
- Mobile-first responsive design
- Follow-up timeline tracking

---

## Technology Stack
| Layer | Technology |
|-------|-----------|
| Backend | Hono v4 + Cloudflare Workers |
| Frontend | Vanilla JS (modular), Tailwind CSS CDN |
| Icons | Font Awesome 6.4 |
| PDF Export | jsPDF + AutoTable |
| Storage | Browser localStorage (IndexedDB-ready) |
| PWA | Service Worker + Web Manifest |
| Build | Vite + @hono/vite-build |
| Deploy | Cloudflare Pages |

---

## File Structure
```
webapp/
├── src/
│   └── index.tsx              # Hono app entry — serves HTML SPA
├── public/static/
│   ├── app.css                # Complete clinical EMR-grade CSS (~650 lines)
│   ├── app-core.js            # App state, navigation, scoring engine
│   ├── app-pages.js           # All page renderers + assessment forms
│   ├── app-scores-reports.js  # VCSS, AVVQ, CIVIQ, LEFS, Reports, PDF
│   ├── app-init.js            # PWA init + DOMContentLoaded
│   ├── manifest.json          # PWA manifest
│   └── sw.js                  # Service Worker
├── ecosystem.config.cjs       # PM2 config
├── vite.config.ts             # Vite + copy-static plugin
├── wrangler.jsonc             # Cloudflare Pages config
└── package.json
```

---

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: Development running ✅
- **Last Updated**: 2026-05-19
```bash
npm run build && npx wrangler pages deploy dist --project-name vascuphysio
```
