/* ============================================================
   MUNYAI KHUTHADZO — CASE STUDIES DATA REPOSITORY
   Clean, professional data without emojis
   ============================================================ */

const PROJECTS_DATA = {
  'mtg-funerals-audit': {
    id: 'mtg-funerals-audit',
    title: 'MTG Funerals: Technical SEO Audit & Local GEO Strategy',
    category: 'Technical SEO',
    badgeClass: 'badge-tech',
    tag: 'Phase 1: Full Audit',
    summary: 'Comprehensive technical audit of mtgfunerals.co.za uncovering 15 technical issues, missing schema, crawl waste, and local GEO gaps.',
    dedicatedPageUrl: 'projects/mtg-funerals-audit.html',
    externalDocUrl: 'https://docs.google.com/document/d/1ddrSdQjmtrfuBxMYeobzDn9Z8yjYYgDc/edit?usp=drivesdk',
    stats: [
      { value: '15', label: 'Issues Found' },
      { value: '3', label: 'Critical Priority' },
      { value: '#1', label: 'Perplexity AI Rank' }
    ],
    tags: ['Screaming Frog', 'MySQL Crawl Pipeline', 'Chrome DevTools', 'JSON-LD Schema', 'Local GEO'],
    about: `MTG Funerals is a reputable funeral services provider operating in Venda and the greater Limpopo region. Despite having strong on-the-ground brand recognition, their digital presence was underperforming in organic search. National directories and insurance aggregators were consistently outranking them for high-intent regional keywords like "burial plans Limpopo" and "funeral cover Venda". The website suffered from indexation leaks, inconsistent canonical signals, and zero structured data to communicate local business entities to search engines.`,
    whatIDid: `I conducted a full technical SEO audit spanning architecture, indexability, on-page optimization, and AI search presence:
• Crawled and catalogued all 105 site URLs, mapping HTTP response codes and canonical tag alignment.
• Isolated 15 distinct technical flaws, categorizing them into Critical, High, and Medium priority impact tiers.
• Fixed critical canonical discrepancies where the HTTP/HTTPS and WWW/non-WWW versions were causing self-cannibalization.
• Designed and validated LocalBusiness and FAQPage JSON-LD schema using Google's Rich Results test.
• Conducted an AI search audit on Perplexity AI and Google AI Overviews to evaluate local entity recognition.`,
    howIDidIt: `Instead of relying purely on standard visual crawl reports, I built an automated data pipeline:
1. Exported Screaming Frog raw crawl datasets into a normalized MySQL database.
2. Wrote custom SQL queries to cross-reference URLs against canonical targets, response codes, and internal link depth.
3. Used Chrome DevTools and Lighthouse to diagnose Core Web Vitals bottlenecks causing mobile lag.
4. Engineered specific entity prompts in Claude and ChatGPT to draft localized, schema-compliant structured data.`,
    sqlSnippet: `-- Automated Check: Canonical Mismatch & Self-Referencing Discrepancies
SELECT 
    url, 
    status_code, 
    canonical_link_element_1 AS target_canonical,
    CASE 
        WHEN canonical_link_element_1 IS NULL THEN 'Missing Canonical'
        WHEN canonical_link_element_1 != url THEN 'Canonical Mismatch / Split Authority'
        ELSE 'Self-Canonicalized (OK)'
    END AS canonical_status
FROM crawl_data
WHERE status_code = 200
ORDER BY canonical_status DESC;`,
    whyItMatters: `Fixing technical SEO flaws is not just about compliance—it directly drives revenue and organic reach:
• Eliminating crawl waste ensures Googlebot discovers and indexes new regional service pages immediately.
• Implementing valid schema helped MTG Funerals get recognized as a primary entity, achieving the #1 citation on Perplexity AI for "burial plans Limpopo"—outranking national corporate conglomerates.
• Repairing 404 links and title tags recovered lost conversion paths for families seeking emergency funeral arrangements.`,
    deliverables: [
      { title: 'Full Technical SEO Audit Document (Google Docs)', url: 'https://docs.google.com/document/d/1ddrSdQjmtrfuBxMYeobzDn9Z8yjYYgDc/edit?usp=drivesdk', type: 'doc' },
      { title: 'Local Funeral Keyword Map (5-Sheet Excel Workbook)', url: 'https://1drv.ms/x/c/d19543b47dda63df/IQC_EgX_GC13QIZYvqvZbjGOAaRGWkMEc8EqSlwRXKx-JGE?e=Pb0QhD', type: 'sheet' },
      { title: 'SQL Audit Query Repository (GitHub)', url: 'https://github.com/Munyai-Khuthadzo/seo-sql-audit-library', type: 'code' }
    ]
  },

  'sql-audit-pipeline': {
    id: 'sql-audit-pipeline',
    title: 'SQL SEO Audit Pipeline & Automated Query Library',
    category: 'SQL Data Engineering',
    badgeClass: 'badge-data',
    tag: 'Phase 2: SQL Pipeline',
    summary: 'Reusable SQL audit pipeline importing Screaming Frog crawl data into MySQL, running 8 automated queries across hundreds of URLs.',
    dedicatedPageUrl: 'projects/sql-audit-pipeline.html',
    externalDocUrl: 'https://github.com/Munyai-Khuthadzo/seo-sql-audit-library',
    stats: [
      { value: '8', label: 'Reusable Queries' },
      { value: '105+', label: 'URLs Analyzed' },
      { value: '3', label: 'Hidden Issues Caught' }
    ],
    tags: ['MySQL', 'Data Engineering', 'Screaming Frog', 'GitHub', 'Automation'],
    about: `Manual SEO reviews are slow, prone to human oversight, and struggle to scale past 50 pages. When auditing large client websites, SEO specialists often spend hours clicking through crawler spreadsheets. This project created an automated database pipeline that imports raw crawler data into MySQL, enabling instant, scriptable audits across thousands of URLs in milliseconds.`,
    whatIDid: `• Built a structured MySQL relational schema tailored to hold Screaming Frog internal HTML crawl exports.
• Developed a library of 8 automated diagnostic queries checking canonical discrepancies, duplicate meta descriptions, redirect loops, and thin content.
• Discovered 3 subtle technical issues on live websites that were completely invisible during manual browser reviews.
• Published the open-source query library on GitHub with full documentation.`,
    howIDidIt: `1. Configured automated CSV imports from Screaming Frog directly into MySQL tables with optimized primary indexing.
2. Built parameterized queries to group URLs by HTTP status codes and internal link depth.
3. Created regular expression checks to validate URL slug naming conventions and taxonomy hierarchies.`,
    sqlSnippet: `-- Query: Identify Orphaned URLs & Low Internal Link Depth
SELECT 
    c.url, 
    c.status_code, 
    c.inlinks, 
    c.crawl_depth
FROM crawl_data c
WHERE c.inlinks <= 1 
  AND c.status_code = 200
ORDER BY c.inlinks ASC, c.crawl_depth DESC;`,
    whyItMatters: `Standard audit tools show data in isolation. Querying crawl data with SQL enables multi-dimensional joins (e.g. linking page speed metrics with search impressions and internal link depth). This cuts client audit turnaround time from 3 days to under 2 hours.`,
    deliverables: [
      { title: 'Open-Source SQL SEO Query Library (GitHub)', url: 'https://github.com/Munyai-Khuthadzo/seo-sql-audit-library', type: 'code' }
    ]
  },

  'gsc-sql-analysis': {
    id: 'gsc-sql-analysis',
    title: 'Google Search Console SQL CTR & Opportunity Analysis',
    category: 'Analytics & Data',
    badgeClass: 'badge-data',
    tag: 'Phase 2: GSC Analysis',
    summary: 'SQL queries on Google Search Console export data—identifying 370+ incremental clicks, branded vs non-branded split, and CTR optimization targets.',
    dedicatedPageUrl: 'projects/gsc-sql-analysis.html',
    externalDocUrl: 'https://docs.google.com/document/d/1huT-phCpBF9qCfxnI0qfdHj1kG7HpYz5/edit?usp=drivesdk',
    stats: [
      { value: '370+', label: 'Extra Clicks Found' },
      { value: '46', label: 'Keywords Mapped' },
      { value: '6', label: 'Dashboard Charts' }
    ],
    tags: ['MySQL', 'Google Search Console', 'CTR Modeling', 'Looker Studio'],
    about: `Google Search Console's web UI is great for quick checks, but it caps row exports and makes advanced segmented analysis tedious. To find genuine organic growth opportunities, you need to calculate expected Click-Through Rates (CTR) based on average ranking position and compare them with actual performance.`,
    whatIDid: `• Exported 3 months of query and page performance metrics from Google Search Console.
• Wrote SQL scripts to compute brand vs non-brand search intent splits using regular expressions.
• Calculated expected CTR curves to isolate keywords ranking in positions 3 to 10 that were underperforming their potential click share.
• Quantified 370+ realistic additional monthly clicks achievable through title tag rewrites and rich snippet enhancements.`,
    howIDidIt: `1. Ingested GSC performance data into a local MySQL analytical instance.
2. Grouped queries by position bands (Positions 1-3, 4-7, 8-10, 11-20).
3. Built an interactive Looker Studio dashboard connected to the dataset to present visual CTR opportunity bubbles to stakeholders.`,
    sqlSnippet: `-- Calculate High-Impression / Low-CTR Opportunity Keywords (Positions 3 - 8)
SELECT 
    query, 
    ROUND(AVG(position), 1) AS avg_position, 
    SUM(impressions) AS total_impressions, 
    SUM(clicks) AS total_clicks,
    ROUND((SUM(clicks) / SUM(impressions)) * 100, 2) AS actual_ctr,
    ROUND((SUM(impressions) * 0.065) - SUM(clicks), 0) AS estimated_click_gain
FROM gsc_performance
WHERE position BETWEEN 3.0 AND 8.0
GROUP BY query
HAVING total_impressions >= 150 AND actual_ctr < 4.0
ORDER BY estimated_click_gain DESC;`,
    whyItMatters: `Instead of guessing which pages to rewrite, this data-first approach mathematically identifies the exact pages where a 15-minute title tag optimization can deliver hundreds of new customer visits without needing more backlinks.`,
    deliverables: [
      { title: 'Full GSC SQL Analysis Report (Google Docs)', url: 'https://docs.google.com/document/d/1huT-phCpBF9qCfxnI0qfdHj1kG7HpYz5/edit?usp=drivesdk', type: 'doc' },
      { title: 'Live Looker Studio Dashboard', url: 'https://datastudio.google.com/reporting/469bcb4b-5083-479f-8138-433277445270', type: 'sheet' }
    ]
  },

  'cwv-analysis': {
    id: 'cwv-analysis',
    title: 'Core Web Vitals Cross-Industry Analysis (7 SA Websites)',
    category: 'Performance',
    badgeClass: 'badge-tech',
    tag: 'Phase 1: Performance',
    summary: 'Core Web Vitals performance analysis across 7 South African websites spanning 6 industries, identifying LCP, CLS, INP, and TTFB metric failure patterns.',
    dedicatedPageUrl: 'projects/cwv-analysis.html',
    externalDocUrl: 'https://docs.google.com/document/d/1OkREWjv8Ckq-P1ST-BdloJZl72j9rrGqmSRzu7qsKWo/edit?usp=drivesdk',
    stats: [
      { value: '7', label: 'Sites Analysed' },
      { value: '6', label: 'Industries Benchmarked' },
      { value: '4', label: 'CWV Metrics Dissected' }
    ],
    tags: ['PageSpeed Insights', 'Lighthouse', 'CWV Analysis', 'Performance Audit'],
    about: `In South Africa, mobile network variability and varying device tiers mean Core Web Vitals directly dictate bounce rate and organic rankings. This research project analyzed 7 live commercial websites across 6 industries to benchmark how local businesses handle LCP, CLS, INP, and server TTFB response times.`,
    whatIDid: `• Benchmarked 7 prominent South African websites across e-commerce, legal, healthcare, funeral services, and finance.
• Evaluated Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), Interaction to Next Paint (INP), and Time to First Byte (TTFB).
• Discovered systemic patterns: hero sliders and unoptimized third-party tracking scripts accounted for 80% of mobile LCP failures.`,
    howIDidIt: `1. Collected lab data using Google Lighthouse under simulated 4G mobile throttling.
2. Cross-referenced real-user field data from the Chrome User Experience Report (CrUX).
3. Analyzed network waterfall requests in Chrome DevTools to locate render-blocking CSS/JS.`,
    sqlSnippet: `/* Summary of Failure Pattern Across 7 Sites */
Metric        | Pass Rate | Primary Cause
--------------|-----------|------------------------------------------
LCP (>2.5s)   | 28%       | Uncompressed hero images & late CSS loading
CLS (>0.1)    | 42%       | Dynamic ad banners & unreserved image sizes
INP (>200ms)  | 57%       | Heavy main-thread JS execution / chatbots
TTFB (>0.8s)  | 71%       | Shared hosting & missing server caching`,
    whyItMatters: `Technical SEO cannot ignore page experience. Fixing LCP and CLS directly improves Google crawl efficiency, lowers bounce rates on mobile networks, and prevents ranking demotions under Google's Page Experience algorithms.`,
    deliverables: [
      { title: 'Read Full CWV Cross-Industry Report (Google Docs)', url: 'https://docs.google.com/document/d/1OkREWjv8Ckq-P1ST-BdloJZl72j9rrGqmSRzu7qsKWo/edit?usp=drivesdk', type: 'doc' }
    ]
  },

  'taskflow-saas-strategy': {
    id: 'taskflow-saas-strategy',
    title: 'TaskFlow: Part A — SaaS SEO Strategy & Funnel Architecture',
    category: 'SaaS Strategy',
    badgeClass: 'badge-data',
    tag: 'Part A: Strategy (Phases 1–5)',
    summary: 'End-to-end simulated SaaS SEO blueprint: 11-keyword universe, buyer psychology mapping, 2 converging funnel chains, and pillar-and-cluster content architecture.',
    dedicatedPageUrl: 'projects/taskflow-saas-strategy.html',
    externalDocUrl: 'https://docs.google.com/document/d/1PWWuVq0jAQNASZkCQQ3qwfGP1McpLwatsGpBjMUaJak/edit',
    stats: [
      { value: '11', label: 'Keywords Mapped' },
      { value: '2', label: 'Funnel Chains' },
      { value: '5', label: 'Cluster Types' }
    ],
    tags: ['SaaS SEO', 'Buyer Psychology', 'Funnel Mapping', 'Topic Clusters', 'Simulation'],
    about: `TaskFlow is a simulated SaaS project management platform built to model the organic growth playbook of enterprise leaders like Asana and Monday.com. 

This project reinforced the critical distinction in organic search: Content SEO = Traffic is the goal, whereas Conversion SEO = Revenue is the goal. 

SaaS keyword research is fundamentally different from general SEO—it isn't built around rankability alone, but around the commercial intent and buyer psychology at every stage of the journey.`,
    whatIDid: `• Mapped an 11-keyword universe categorized by buyer psychology: Problem-aware (TOFU), Solution-aware (MOFU), and Competitor/Comparison (BOFU).
• Traced 2 multi-path funnel chains proving how disparate unbranded problem searches converge on high-intent conversion destinations.
• Discovered a critical strategic content gap: the "Why TaskFlow" product bridge page.
• Architected a pillar-and-cluster network around the core /project-management-software/ pillar with 5 cluster categories.
• Formulated intent rules for the Conversion SEO layer (Trial, Demo, Pricing, and Onboarding pages).`,
    howIDidIt: `1. Analyzed competitor SERP footprints across Asana, Monday.com, ClickUp, and Trello.
2. Segmented queries by commercial intent rather than search volume alone.
3. Designed an internal linking hierarchy where clusters link up to the pillar, the pillar links down to clusters, and alternative pages link sideways to conversion surfaces.`,
    sqlSnippet: `/* Content SEO vs Conversion SEO Architecture */
Intent Stage | Query Example                     | Page Type       | Primary KPI
-------------|-----------------------------------|-----------------|----------------------
TOFU         | why is my team missing deadlines  | Blog Post       | Qualified Traffic
MOFU         | best team management software     | Listicle / Hub  | Consideration / Trust
BOFU         | Asana alternatives                | Comparison Page | Trial Signups (MRR)
BOFU         | TaskFlow free trial               | Conversion Page | Paid Activation (ARR)`,
    whyItMatters: `Standard SEO agencies deliver traffic spikes that never show up on the company's P&L. By aligning content architecture with buyer psychology, this strategy creates a predictable pipeline turning search impressions into paying SaaS subscribers.`,
    deliverables: [
      { title: 'Read Part A (Phases 1–5) in Full Case Study Document (Google Docs)', url: 'https://docs.google.com/document/d/1PWWuVq0jAQNASZkCQQ3qwfGP1McpLwatsGpBjMUaJak/edit', type: 'doc' },
      { title: 'Explore Part B: Conversion SEO & Trial Page Optimisation', url: 'projects/taskflow-conversion-seo.html', type: 'code' }
    ]
  },

  'taskflow-conversion-seo': {
    id: 'taskflow-conversion-seo',
    title: 'TaskFlow: Part B — Conversion SEO & Trial Page Optimisation',
    category: 'Conversion SEO',
    badgeClass: 'badge-tech',
    tag: 'Part B: Conversion SEO (Modules 1–4)',
    summary: 'Optimising SaaS trial surfaces: above-the-fold CRO, SoftwareApplication schema, Core Web Vitals remediation, and GA4 measurement frameworks.',
    dedicatedPageUrl: 'projects/taskflow-conversion-seo.html',
    externalDocUrl: 'https://docs.google.com/document/d/1PWWuVq0jAQNASZkCQQ3qwfGP1McpLwatsGpBjMUaJak/edit',
    stats: [
      { value: '14-Day', label: 'Consistent Trial' },
      { value: '0', label: 'Schema Warnings' },
      { value: '4', label: 'BOFU Surfaces' }
    ],
    tags: ['Conversion SEO', 'CRO', 'JSON-LD Schema', 'Core Web Vitals', 'GA4 Analytics'],
    about: `Conversion SEO bridges search strategy with front-end code and user psychology. While Content SEO focuses on attracting organic visitors, Conversion SEO is laser-focused on turning that traffic into recurring software revenue.

In this phase, I took the strategic blueprint and built a fully validated, production-ready SaaS Free Trial Page, solved critical Core Web Vitals latency, and fixed an editorial consistency bug across search snippet metadata.`,
    whatIDid: `• Engineered an above-the-fold trial page layout answering: What is this? Is this for me? What should I do next?
• Implemented 3 robust trust signals: Social proof (14,000+ teams), Risk reversal (export data in 1 click), and Security (E2EE encryption).
• Authored and validated Schema.org SoftwareApplication JSON-LD structured data with 0 errors and 0 warnings.
• Diagnosed 7 Core Web Vitals latency points (LCP, CLS, INP) on the trial page and provided engineering fixes.
• Discovered and resolved an editorial inconsistency: synchronized the free trial duration to a verified 14 days across hero copy, title tags, meta descriptions, and FAQs.
• Created a 4-pillar GA4 measurement framework (Organic CVR, Assisted Conversions, Scroll Depth, CTA CTR).`,
    howIDidIt: `1. Designed the trial page UI in Figma and implemented it with semantic HTML5, CSS3, and JavaScript.
2. Validated Schema markup with Google's Rich Results Test tool.
3. Formulated title tags and meta descriptions matching strict intent formulas.
4. Created an internal linking feeder map connecting comparison and alternative pages directly to conversion forms.`,
    sqlSnippet: `<!-- Validated Schema.org SoftwareApplication Markup -->
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TaskFlow",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "12",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "200"
  }
}`,
    whyItMatters: `A high-traffic conversion page that fails to convert is wasted marketing spend. Treating conversion pages as technical SEO surfaces protects crawlability, boosts CTR from search snippets, and eliminates the doubt that prevents visitors from starting a trial.`,
    deliverables: [
      { title: 'Read Part B (Modules 1–4) in Full Case Study Document (Google Docs)', url: 'https://docs.google.com/document/d/1PWWuVq0jAQNASZkCQQ3qwfGP1McpLwatsGpBjMUaJak/edit', type: 'doc' },
      { title: 'Review Part A: SaaS SEO Strategy & Funnel Architecture', url: 'projects/taskflow-saas-strategy.html', type: 'doc' }
    ]
  }
};
