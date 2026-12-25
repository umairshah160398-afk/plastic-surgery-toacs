# Plastic Surgery TOACS – FCPS Examination Preparation

Comprehensive, responsive, offline-capable **Progressive Web App (PWA)** designed for postgraduate Plastic Surgery trainees preparing for the **FCPS Plastic Surgery TOACS examination**.

> **Content Disclaimer:** All bundled cases are explicitly labelled **AI-Generated Practice Cases** (not official CPSP examination questions). All bundled visuals are labelled **Illustrative Educational Diagrams** (not patient photographs). References cite real established textbooks and clinical guidelines (Grabb & Smith's, Neligan, Green's Operative Hand Surgery, ABA/ATLS, AJCC 8th ed., BAD/NCCN, BOAST/BAPRAS).

## Features Included

- **47 Postgraduate FCPS-Calibre TOACS Stations** across all 8 subspecialties (Burns, Hand Surgery, Reconstructive Surgery, Head & Neck, Congenital Anomalies, Aesthetic Surgery, Skin & Soft Tissue Tumours, and Surgical Anatomy).
- **51 Rapid Revision Flashcards** with Leitner spaced-repetition grading (`Missed` / `Review Soon` / `Got It`).
- **11 Image-Based Stations** with zoomable lightbox viewer & **Blind Quiz Mode** + custom upload support for authorised clinical photos and PDF teaching materials.
- **Interactive Adult Lund & Browder TBSA & Parkland / ABA Fluid Calculator** (accounts for hours elapsed since burn injury).
- **3 Study Modes**: Learning Mode (progressive reveal), Timed Examination Mode (configurable circuit, live timer, auto-advance, written responses), and Rapid Revision Mode.
- **Customisable 9-Domain Examiner Marking Rubrics** (clearly labelled as custom study rubrics, not an official CPSP marking scheme).
- **Dashboard & Smart Revision Engine**: Total/completed/remaining/favourites/weak topics/overall score, subspecialty performance bars, 14-day daily activity chart, domain mastery, and priority revision queue.
- **Persistent SQLite Database & Auth**: Uses Node.js 22 native `node:sqlite`, salted `scrypt` password hashing, and session cookies/tokens.
- **Exports & Backup**: PDF handouts/exam reports/progress reports (`pdfkit`), Excel `.xlsx` workbooks (`exceljs`), and JSON backup/restore (merge or replace).
- **Light & Dark Modes** + **Installable Android / Desktop PWA** (`manifest.json` + `sw.js`).

## Demo Account

- **Email:** `demo@fcps-toacs.pk`
- **Password:** `demo1234`
- (Or register your own trainee account directly from the Sign In screen.)

---

## Quick Start (Local Computer — Windows, macOS, or Linux)

### Prerequisite
Install **Node.js 22+** from https://nodejs.org/

### Steps
```bash
# 1. Unzip the archive and open a terminal inside the folder
cd plastic-surgery-toacs

# 2. Install dependencies
npm install

# 3. Build the frontend (already pre-built inside dist/, run after editing src/)
npm run build

# 4. Start the server
npm start
```

Open **http://localhost:3001** in your browser.

---

## Deploy Online (HTTPS — Required to Install on Android Phone)

### Option A: Render.com (Recommended, Blueprint Included)
1. Push this folder to a GitHub repository.
2. Go to [render.com](https://render.com) → **New → Blueprint** → connect the repository.
3. Render automatically reads `render.yaml`, builds the app, mounts a persistent `/data` disk for your SQLite DB and uploads, and provides a free **HTTPS** URL.

### Option B: Docker / Any VPS
```bash
docker build -t plastic-toacs .
docker run -d -p 3001:3001 -v toacs_data:/data --name plastic-toacs plastic-toacs
```
Put behind Caddy / Nginx with HTTPS (e.g., Let's Encrypt).

### Install as an App on Android (PWA)
1. Open your deployed **HTTPS** URL in **Google Chrome** on Android.
2. Tap the menu (`⋮`) → **"Install app"** / **"Add to Home screen"**.
3. The app launches full-screen with its teal surgical icon and caches the shell & diagrams offline.

---

## Expanding with Hundreds of Additional Cases
- **Inside the App**: Click **New Case** or go to **Manage & Backup** to add stations, create custom categories, upload photos/PDFs, or edit rubrics.
- **Bulk Import / Backup**: Use **Manage & Backup → Download JSON Backup** to see the exact schema, add stations programmatically, and **Restore Backup JSON** in `merge` mode.
