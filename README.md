# Munyai Khuthadzo — Technical SEO & Data Portfolio

A modern, high-performance portfolio website engineered for **Munyai Khuthadzo**, Technical SEO Specialist & Data Analyst.

---

## 🎨 Design & Aesthetic System

- **Navbar / Header:** Dark Slate Navy (`#0B1120` / `rgba(11, 17, 32, 0.95)`)
- **Body Canvas:** Distinct Deep Dark Purple (`#1A0A2E` canvas, `#140724` alternating sections, `#23103D` cards)
- **Footer:** Deep Charcoal / Navy (`#070B14` / `#04060B`)
- **Hero Title:** Solid crisp white (`#FFFFFF`) — clean, executive feel with no gradients
- **Body Copy:** High-legibility Slate Grey (`#94A3B8`)
- **Accents:** Electric Blue (`#60A5FA` / `#2563EB`) and Emerald Green (`#10B981`)
- **Icons:** 100% SVG line icons — zero informal emojis

---

## 📁 Project Structure

```text
portfolio-redesign/
│
├── index.html                   # Main single-page portfolio & drawer host
├── README.md                    # Documentation & deployment guide
├── PROJECT_GUIDE.md             # How to add future case studies step-by-step
│
├── css/
│   ├── style.css                # Core design system, layout, typography, cards
│   ├── drawer.css               # Slide-over case study drawer reader
│   └── syntax.css               # SQL syntax highlighter & data tables
│
├── js/
│   ├── projects-data.js         # Complete content for all case studies
│   └── main.js                  # Drawer logic, URL hash routing, counters, mobile nav
│
├── projects/
│   ├── mtg-funerals-audit.html  # Standalone MTG Funerals Technical SEO Audit
│   ├── sql-audit-pipeline.html  # Standalone SQL SEO Audit Pipeline & Queries
│   ├── gsc-sql-analysis.html    # Standalone Google Search Console SQL CTR Analysis
│   ├── cwv-analysis.html        # Standalone Core Web Vitals (7 SA Sites)
│   ├── taskflow-saas-strategy.html    # Standalone TaskFlow Part A (SaaS Strategy)
│   ├── taskflow-conversion-seo.html   # Standalone TaskFlow Part B (Conversion SEO)
│   └── project-template.html    # Turn-key reusable template for future projects
│
└── assets/
    └── docs/
        └── Munyai_Khuthadzo_CV.pdf # Your official resume / CV
```

---

## 🚀 How to Run Locally

### Option 1: Double-Click (Immediate)
Simply double-click `index.html` to open it in Chrome, Edge, Brave, or Firefox.

### Option 2: Local Python Server (Recommended)
Open a terminal (PowerShell or Command Prompt) in this folder and run:
```bash
python -m http.server 8080
```
Then visit: [http://localhost:8080](http://localhost:8080)

### Option 3: VS Code Live Server
Open the folder in VS Code, install the **Live Server** extension, and click **"Go Live"** in the bottom right status bar.

---

## 🌐 How to Publish to GitHub Pages

To replace your live website at [https://munyai-khuthadzo.github.io](https://munyai-khuthadzo.github.io) with this new build:

1. Open PowerShell or Git Bash inside this folder (`portfolio-redesign`).
2. Run the following commands:

```bash
# Initialize git if not already initialized
git init

# Add all files
git add .

# Create your commit
git commit -m "Upgrade portfolio: Modern dark theme, slide-over drawer reader, SQL pipeline showcase"

# Ensure main branch
git branch -M main

# Link to your GitHub repository
git remote add origin https://github.com/Munyai-Khuthadzo/munyai-khuthadzo.github.io.git

# Push changes live
git push -u origin main --force
```

Your live site at `https://munyai-khuthadzo.github.io` will update automatically within 1 to 2 minutes.

---

## 🛠️ How to Customize Case Studies

All case study content in the slide-over drawer is organized cleanly in `js/projects-data.js`. 
To add new deliverables, modify SQL snippets, or update metrics:
1. Open `js/projects-data.js`.
2. Edit the corresponding project object (`mtg-funerals-audit`, `sql-audit-pipeline`, `gsc-sql-analysis`, or `cwv-analysis`).
3. Save the file — changes reflect instantly in the reader drawer without needing HTML template changes!
