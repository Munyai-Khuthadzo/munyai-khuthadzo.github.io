# How to Add New Case Studies & Projects to Your Portfolio

This step-by-step guide explains how your portfolio is structured and how you can add future case studies yourself in just 3 quick steps.

---

## 🏗️ How the Project System Works

Your site uses a high-performance **dual architecture**:
1. **Interactive Drawer Reader:** When a visitor clicks **"Read Case Study"**, a slide-over panel opens instantly without reloading the page, reading data from `js/projects-data.js`.
2. **Dedicated Standalone Page:** When a visitor clicks **"Full Page"** (or clicks "Open Standalone Page" inside the drawer), they navigate to a dedicated HTML page in the `projects/` folder with a sticky table of contents and full documentation.

---

## 🚀 3-Step Guide to Add a New Project

### Step 1: Create the Standalone HTML Page
1. Go to the `projects/` folder.
2. Make a copy of `project-template.html`.
3. Rename the copy to your new project slug (e.g., `ecommerce-audit.html` or `log-analysis.html`).
4. Open the new file in your code editor (e.g., VS Code or Notepad).
5. Search for `[EDIT` and fill in:
   - `<title>` and `<meta name="description">`
   - Hero title, badge, and the 4 metrics overview grid
   - The 6 storytelling sections (Context, Scope, SQL Workflow, Business Impact, Story, Deliverables)
   - Your SQL snippet inside the `<pre><code>` block
   - Deliverable links (Google Docs, Sheets, GitHub)
   - Bottom navigation links ("Previous Project" / "Next Project")

---

### Step 2: Register the Project in `js/projects-data.js`
Open `js/projects-data.js` and add an entry inside the `PROJECTS_DATA` object with your slug:

```javascript
'ecommerce-audit': {
  id: 'ecommerce-audit',
  title: 'Luxury Retail E-Commerce SEO Audit & Canonical Cleanup',
  category: 'Technical SEO',
  badgeClass: 'badge-tech', // Options: badge-tech, badge-data, or badge-ai
  tag: 'Phase 1: Architecture',
  summary: 'Full technical diagnostic of an e-commerce catalog fixing faceted navigation crawl traps and orphan product pages.',
  dedicatedPageUrl: 'projects/ecommerce-audit.html', // <-- Points to your new HTML file
  externalDocUrl: 'https://docs.google.com/document/d/...',
  stats: [
    { value: '2,400', label: 'URLs Crawled' },
    { value: '18%', label: 'Crawl Waste Cut' },
    { value: '+35%', label: 'Category Indexation' }
  ],
  tags: ['MySQL', 'Faceted Navigation', 'Screaming Frog', 'Robots.txt'],
  about: `Project background and context...`,
  whatIDid: `Key discoveries and actions taken...`,
  howIDidIt: `Technical methodology and tools...`,
  sqlSnippet: `-- SQL query you used
SELECT url, status_code FROM crawl_data WHERE ...;`,
  whyItMatters: `Commercial and business results...`,
  deliverables: [
    { title: 'Full Technical Audit Document (Google Docs)', url: 'https://docs.google.com/...', type: 'doc' },
    { title: 'Faceted Navigation Rules (GitHub)', url: 'https://github.com/...', type: 'code' }
  ]
},
```

---

### Step 3: Add the Project Card in `index.html`
Open `index.html`, scroll to line ~234 (`<div class="projects-grid">`), and add your new card:

```html
<!-- New Project Card -->
<div class="project-card">
  <div class="card-top">
    <span class="card-category-badge badge-tech">Phase 1: Architecture</span>
    <h3 class="card-title">Luxury Retail E-Commerce SEO Audit</h3>
  </div>
  <div class="card-body">
    <p class="card-summary">
      Full technical diagnostic of an e-commerce catalog fixing faceted navigation crawl traps and orphan product pages.
    </p>
    <div class="card-tags">
      <span class="tag-pill">MySQL</span>
      <span class="tag-pill">Screaming Frog</span>
      <span class="tag-pill">Faceted Nav</span>
    </div>
  </div>
  <div class="card-metrics-strip">
    <div class="metric-item"><strong>2,400</strong> URLs Crawled</div>
    <div class="metric-item"><strong>18%</strong> Waste Cut</div>
    <div class="metric-item"><strong>+35%</strong> Indexation</div>
  </div>
  <div class="card-actions">
    <!-- Links drawer to your ID -->
    <button class="btn btn-primary btn-sm" data-open-drawer="ecommerce-audit">Read Case Study</button>
    <!-- Links directly to your dedicated HTML page -->
    <a href="projects/ecommerce-audit.html" class="btn btn-secondary btn-sm">Full Page</a>
  </div>
</div>
```

---

## 🔍 How to Test Your Changes Locally
Double-click `index.html` in your browser, or run in terminal:
```bash
python -m http.server 8080
```
Then check:
1. Does clicking **"Read Case Study"** open the slide-over drawer with your project details?
2. Does clicking **"Full Page"** open `projects/ecommerce-audit.html`?
3. Inside the drawer, does **"Open Standalone Page"** in the top right open your dedicated page?

---

## 🚢 How to Deploy Updates to GitHub Pages
When you are ready to publish your new project live:
```bash
git add .
git commit -m "Add new case study: [Project Name]"
git push origin main
```
Your live site will update automatically within 1 to 2 minutes!
