# VascuPhysio — GitHub Setup, Deployment & Recovery Guide

## ⚡ Quick Start After Download

```bash
# 1. Extract the source backup
tar -xzf VascuPhysio_GitHub_Source_Code.tar.gz
cd webapp/

# 2. Install dependencies
npm install

# 3. Build
npm run build

# 4. Run locally
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000
# Visit: http://localhost:3000
```

---

## 📦 Source Downloads

| Asset | URL |
|-------|-----|
| **Full backup (with git history)** | https://www.genspark.ai/api/files/s/j8IokWI0 |
| **Source code only (no node_modules)** | https://www.genspark.ai/api/files/s/G1uzGkO1 |

---

## 🐙 Push to GitHub

### Step 1 — Create a GitHub Personal Access Token
1. Go to: https://github.com/settings/tokens/new
2. Select scopes: `repo` (full control)
3. Generate and copy the token

### Step 2 — Create GitHub Repository
```bash
curl -X POST https://api.github.com/user/repos \
  -H "Authorization: token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"vascuphysio","description":"Varicose Veins Physiotherapy Assessment Platform - SVIMS","private":false}'
```

### Step 3 — Push Code
```bash
cd webapp/
git remote add github https://YOUR_USERNAME:YOUR_TOKEN@github.com/YOUR_USERNAME/vascuphysio.git
git push -f github main
```

### Or use GitHub CLI
```bash
gh auth login
gh repo create vascuphysio --public --description "VascuPhysio Assessment Platform"
git remote add origin https://github.com/YOUR_USERNAME/vascuphysio.git
git push -u origin main
```

---

## ☁️ Deploy to Cloudflare Pages

```bash
# 1. Get API token from: https://dash.cloudflare.com/profile/api-tokens
export CLOUDFLARE_API_TOKEN=your_cloudflare_token

# 2. Build
npm run build

# 3. Create project and deploy
npx wrangler pages project create vascuphysio --production-branch main
npx wrangler pages deploy dist --project-name vascuphysio

# Your app will be live at:
# https://vascuphysio.pages.dev
```

---

## 🌐 Deploy to Vercel (Alternative — Easiest)

```bash
npm i -g vercel
npm run build
# Deploy dist/ as a static site:
vercel dist/ --prod
```

Or connect GitHub repo at https://vercel.com — it auto-deploys on every push.

---

## 🔥 Deploy to Netlify (Alternative)

```bash
# Install CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --dir=dist --prod
```

Or drag-and-drop the `dist/` folder at https://app.netlify.com/drop

---

## 🗄️ Adding Cloud Database (Optional Future Enhancement)

The current app uses **localStorage** (no server needed).  
For multi-user / cloud sync, add Supabase:

```bash
npm install @supabase/supabase-js
```

Create `.dev.vars`:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

---

## 📁 Project Structure

```
vascuphysio/
├── src/
│   └── index.tsx              # Hono edge server entry
├── public/static/
│   ├── app.css                # Clinical EMR-grade CSS (20KB)
│   ├── app-core.js            # App state, navigation, scoring engine (28KB)
│   ├── app-pages.js           # All 17 assessment section forms (88KB)
│   ├── app-scores-reports.js  # VCSS/AVVQ/CIVIQ/LEFS/PDF export (64KB)
│   ├── app-init.js            # PWA init + DOMContentLoaded
│   ├── manifest.json          # PWA manifest
│   └── sw.js                  # Service Worker (offline support)
├── ecosystem.config.cjs       # PM2 startup config
├── vite.config.ts             # Vite build + static copy plugin
├── wrangler.jsonc             # Cloudflare Pages config
└── package.json               # Dependencies
```

---

## 🔁 Recovery Instructions (If Sandbox Is Lost)

1. Download backup: https://www.genspark.ai/api/files/s/j8IokWI0
2. Extract: `tar -xzf VascuPhysio_Complete_Backup.tar.gz`
3. `cd webapp && npm install`
4. `npm run build`
5. `pm2 start ecosystem.config.cjs`

---

## 🩺 Clinical Sections Included (All 17)

| # | Section |
|---|---------|
| S1 | Patient Demographics, UHID, Occupational Profile, BMI |
| S2 | Chief Complaints, HPI, Venous Symptom Analysis (12 symptoms, NRS), Obstetric Hx |
| S3 | Wells DVT Score, Red Flags (9), ABPI bilateral, Caprini Risk |
| S4 | Observation (12 findings), Palpation (8), Edema Grading (+1 to +4), Girth, CEAP |
| S5 | ROM Goniometry (13 joints), Oxford MMT, Heel-Rise, Calf Pump (VRT/EF/RVF), FPI-6 |
| S6 | 6MWT, TUG, 5×STS, Stair Climbing, Borg Scales |
| S7 | Duplex Ultrasound — SFJ/SSJ/GSV/SSV/Deep veins, Air Plethysmography |
| S8 | 10 Special Tests (Trendelenburg, Perthes, Schwartz, Pratt, Fegan, Homan's…) |
| S9 | VCSS (10 items/30pts) + AVVQ (12Q/100) + CIVIQ-20 GIS + LEFS + HADS + PSQI + TSK |
| S10 | PUSH Tool 3.0 + Bates-Jensen BJWAT (13 items) |
| S11 | Compression Therapy — RAL Class, Donning, Compliance |
| S12 | ICF Framework |
| S13 | Clinical Reasoning + Differential Diagnosis |
| S14 | SMART Goals (Short/Long-term) |
| S15 | Management Plan + HEP Diary |
| S16 | Follow-up Timeline + Serial Outcome Table |
| S17 | SOAP Notes (Auto-generate + Edit) + PDF Export |
