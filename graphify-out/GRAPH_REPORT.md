# Graph Report - cgb-website  (2026-11-30)

## Corpus Check
- 7 files · ~35,905 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 671 nodes · 1092 edges · 50 communities (41 shown, 9 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.81)
- Token cost: 129,270 input · 0 output

## Community Hubs (Navigation)
- Home UI Components
- Changelog and Releases
- Business Permit Services
- Education and Youth Programs
- Deployment Guide
- App Shell and Routing
- Dev Tooling Dependencies
- Content Indexing Script
- Markdown Rendering UI
- Runtime Dependencies
- README and Docs Index
- App TS Config
- Node TS Config
- i18n Dependencies
- ESLint Config
- Starter Kit Audit
- Category Registration
- Executive Office Content
- NPM Scripts
- Shared Markdown Parsing
- Data Management Docs
- Government Categories YAML
- Companion JSON and Tooling
- Legislative Index
- Vite Build Config
- Vercel Config
- Further Docs Links
- Departments Index
- Agriculture Index
- Business Index
- Disaster Prep Index
- Education Index
- Environment Index
- Waste Disposal Index
- Health Services Index
- Housing Index
- Infrastructure Index
- Social Welfare Index
- Lint-Staged Rules
- Language Switcher
- Services Categories YAML
- Tailwind Typography
- Root TS Config
- UI Primitives
- Format Script
- Template Logos
- Empty Market Stalls Page
- Project Structure

## God Nodes (most connected - your core abstractions)
1. `Document()` - 21 edges
2. `cn()` - 19 edges
3. `compilerOptions` - 19 edges
4. `compilerOptions` - 17 edges
5. `Container()` - 16 edges
6. `react` - 16 edges
7. `Deployment Guide for Local Government Websites` - 14 edges
8. `CategoryPage()` - 12 edges
9. `react-router` - 12 edges
10. `Section()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `services.yaml structure (categories, category, slug, description, subcategories)` --semantically_similar_to--> `services.yaml categories config`  [INFERRED] [semantically similar]
  src/data/README.md → STARTER-KIT-README.md
- `markdownLoader.ts content loading utilities` --semantically_similar_to--> `scripts/index-content.mjs (npm run index-content)`  [INFERRED] [semantically similar]
  src/lib/README.md → docs/meilisearch.md
- `Content Design Principle: "If you ask, this is the info your LGU can give you"` --semantically_similar_to--> `Content best practices and checklist`  [INFERRED] [semantically similar]
  src/data/README.md → STARTER-KIT-README.md
- `Three Content File Types (index.yaml, .md, .json)` --semantically_similar_to--> `YAML + Markdown Content System`  [INFERRED] [semantically similar]
  CONTENT-MANAGEMENT.md → CLAUDE.md
- `OG Image Template (1200x630)` --conceptually_related_to--> `Default BetterGov.ph Title/Meta (theme-color #0A44BD)`  [INFERRED]
  public/og-image-template.html → index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Supported deployment platform options** — deployment_guide_vercel_deployment, deployment_guide_netlify_deployment, deployment_guide_github_pages_deployment, deployment_guide_traditional_web_hosting, deployment_guide_aws_s3_terraform [EXTRACTED 1.00]
- **Meilisearch indexing and search flow** — docs_meilisearch_index_content_script, docs_meilisearch_content_index, docs_meilisearch_search_page, docs_meilisearch_env_vars [EXTRACTED 1.00]
- **Business permit lifecycle (register, renew, participate)** — content_services_business_apply_for_barangay_clearance_and_mayors_business_permits_business_partnership_setup, content_services_business_renew_permits_and_pay_local_business_taxes_renew_permits_guide, content_services_business_join_trade_fairs_business_expos_or_tourism_promotions_trade_fairs_guide, content_services_business_apply_for_barangay_clearance_and_mayors_business_permits_lapu_lapu_bplo, content_services_business_renew_permits_and_pay_local_business_taxes_business_one_stop_shop [INFERRED 0.75]
- **People-first Task-first Design Vision** — inspiration_north_star, content_guide_content_principles, content_management_service_title_pattern, inspiration_consistent_service_pages [INFERRED 0.75]
- **CHO and barangay health center primary care programs** — content_services_health_services_access_maternal_care_and_child_immunization_maternal_care_child_immunization, content_services_health_services_get_free_check_ups_basic_medicines_and_vaccines_free_health_services, content_services_health_services_join_health_programs_nutrition_dengue_control_tb_treatment_health_programs, content_services_health_services_access_maternal_care_and_child_immunization_city_health_office, content_services_health_services_access_maternal_care_and_child_immunization_barangay_health_center [INFERRED 0.85]
- **CENRO/barangay solid waste services under RA 9003** — content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_garbage_collection_schedules, content_services_garbage_waste_disposal_learn_proper_waste_segregation_and_disposal_methods_waste_segregation_guidelines, content_services_garbage_waste_disposal_report_illegal_dumping_or_waste_management_violations_report_illegal_dumping, content_services_garbage_waste_disposal_request_special_waste_collection_hazardous_materials_electronics_special_hazardous_ewaste_collection, content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_cenro, content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_ra_9003 [INFERRED 0.85]
- **Fork-to-live onboarding flow** — readme_fork_workflow, readme_setup_script, starter_kit_readme_env_config, starter_kit_readme_vercel_deployment [INFERRED 0.85]
- **Typography theme rendering system** — src_lib_readme_typographytheme, src_lib_readme_typographythemes_registry, src_lib_readme_theme_switching, src_lib_readme_markdown_components [INFERRED 0.85]
- **Markdown Rendering Pipeline** — claude_document_component, claude_markdownloader_ts, claude_interpolate, claude_companion_json, claude_react_markdown, src_lib_markdowncomponents [INFERRED 0.85]
- **Category Registration** — claude_add_category_procedure, src_data_services, src_data_government, claude_category_index_yaml, claude_categoryindexmap [EXTRACTED 1.00]
- **Meilisearch Indexing Flow** — claude_meilisearch_search, claude_index_content_mjs, claude_markdownparse_ts, src_lib_meilisearch, claude_search_route [INFERRED 0.85]

## Communities (50 total, 9 thin omitted)

### Community 0 - "Home UI Components"
Cohesion: 0.07
Nodes (59): CategoryGrid(), CategoryGridItem, getIcon(), GovernmentActivitySection(), GovernmentActivitySectionProps, ServicesSection(), CategoryPage(), CategoryPageProps (+51 more)

### Community 1 - "Changelog and Releases"
Cohesion: 0.05
Nodes (38): @bettergov/kapwa Component Library, Keep a Changelog / Semantic Versioning, Meilisearch Content Search, Migration react-router-dom v7 to react-router v8, Tailwind CSS v4 Migration, Terraform AWS S3 Static Site Deployment, Release 0.1.0 (Kapwa, Tailwind v4, react-helmet-async), Release 0.2.0 (Government section, companion JSON) (+30 more)

### Community 2 - "Business Permit Services"
Cohesion: 0.06
Nodes (41): BIR Form 1903 registration, How to Set Up a Business Partnership, Community Tax Certificate (CTC), Employer registration (SSS, PhilHealth, Pag-IBIG), Lapu-Lapu City BPLO (Business Permit and Licensing Office), SEC eSPARC registration, City Information Office, Trade fair KPIs (foot traffic, conversion, AOV) (+33 more)

### Community 3 - "Education and Youth Programs"
Cohesion: 0.07
Nodes (39): PESO Lapu-Lapu City, DepEd Lapu-Lapu Division, DSWD educational assistance (AICS), Access Educational Support Programs from the LGU, Free School Supplies (Special Education Fund), Special Program for the Employment of Students (SPES), Apply for Local Scholarships, CHED Merit Scholarship (CMSP) (+31 more)

### Community 4 - "Deployment Guide"
Cohesion: 0.07
Nodes (36): Deployment Guide for Local Government Websites, Automatic Deployments (production on main, previews on PRs/branches), AWS S3 Static Hosting with Terraform, CI/CD Pipeline (GitHub Actions lint+build then Vercel deploy), CloudFront CDN distribution (optional HTTPS), Environment-specific configs (.env.local, .env.staging, .env.production), GitHub Pages Deployment via GitHub Actions, Netlify Deployment (+28 more)

### Community 5 - "App Shell and Routing"
Cohesion: 0.11
Nodes (22): nuqs@^2.6.0, nuqs, react-router, App(), Footer(), Navbar(), utilityLinks, ScrollToTop() (+14 more)

### Community 6 - "Dev Tooling Dependencies"
Cohesion: 0.11
Nodes (25): devDependencies, husky@^9.1.7, lint-staged@^17.2.0, postcss@^8.5.6, prettier@^3.6.2, tailwindcss@^4.0.0, tw-animate-css@^1.4.0, @types/node@^26.1.2 (+17 more)

### Community 7 - "Content Indexing Script"
Cohesion: 0.12
Nodes (17): client, __dirname, indexContent(), loadMarkdownPages(), ROOT, stripMarkdown(), askQuestion(), __dirname (+9 more)

### Community 8 - "Markdown Rendering UI"
Cohesion: 0.16
Nodes (16): react-markdown + remark-gfm, react, ThemeSelectorProps, DocumentHeading, extractHeadings(), nodeText(), slugify(), stripInlineMarkdown() (+8 more)

### Community 9 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @bettergov/kapwa@^1.2.4, clsx@^2.1.1, dotenv@^17.2.2, js-yaml@^5.2.2, meilisearch@^0.60.0, react@^19.1.1, react-dom@^19.1.1 (+15 more)

### Community 10 - "README and Docs Index"
Cohesion: 0.10
Nodes (20): iyanski/betterlocalgov upstream repo, CONTENT-GUIDE.md, CONTENT-MANAGEMENT.md, Contributors (iyanski, Nicu Listana), DEPLOYMENT-GUIDE.md, README.md (Local Government Website Starter Kit), Fork, upstream remote and sync workflow, @bettergov/kapwa UI components (+12 more)

### Community 11 - "App TS Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+12 more)

### Community 12 - "Node TS Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+10 more)

### Community 13 - "i18n Dependencies"
Cohesion: 0.14
Nodes (9): i18next@^26.3.6, i18next-browser-languagedetector@^8.2.0, i18next-http-backend@^4.0.1, react-i18next@^17.0.11, i18next, i18next-browser-languagedetector, i18next-http-backend, react-i18next (+1 more)

### Community 14 - "ESLint Config"
Cohesion: 0.15
Nodes (12): eslint@^10.8.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.3, globals@^17.8.0, typescript-eslint@^8.65.0, eslint, @eslint/js (+4 more)

### Community 15 - "Starter Kit Audit"
Cohesion: 0.17
Nodes (11): Local Government Website Starter Kit Summary, Audit Results: generic vs Lapu-Lapu City specific content, Configuration System (env vars, .env.example, setup script), Generic service content template, Deployment Strategy phases (core kit, content templates, advanced features), Documentation Package (STARTER-KIT-README, CONTENT-GUIDE, DEPLOYMENT-GUIDE, env.example), Lapu-Lapu City specific content (15 files), Setup Automation (npm run setup, scripts/setup-starter-kit.js) (+3 more)

### Community 16 - "Category Registration"
Cohesion: 0.26
Nodes (8): Category index.yaml (pages, title, description, layout grid|list), categoryIndexMap, content/government/ tree, content/services/ tree, Lucide React Icon Names, Adding new services procedure, government.yaml government info config, services.yaml categories config

### Community 17 - "Executive Office Content"
Cohesion: 0.23
Nodes (10): Invite the Mayor to Your Event, Mayor (chief executive of LGU), Mayoral History and Key Facts, Mayor's Community Assistance Program, Philippine National and Local Elections, Office of the Mayor, Sangguniang Panlungsod / Sangguniang Bayan, Vice Mayor (+2 more)

### Community 18 - "NPM Scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, format, format:check, index-content, lint, lint:fix (+3 more)

### Community 19 - "Shared Markdown Parsing"
Cohesion: 0.22
Nodes (9): docs/meilisearch.md, Document Viewer Component, scripts/index-content.mjs, src/lib/markdownLoader.ts, src/lib/markdownParse.ts, Meilisearch Search (optional), Category Page Markdown ({page}.md), /search Route (conditional on VITE_MEILISEARCH_HOST) (+1 more)

### Community 20 - "Data Management Docs"
Cohesion: 0.25
Nodes (6): Contribution guidelines (content and technical), WCAG 2.1 accessibility, Government Services Data Management README, Direct YAML loading via yamlLoader.ts (no conversion), services.yaml structure (categories, category, slug, description, subcategories), YAML formatting tips

### Community 21 - "Government Categories YAML"
Cohesion: 0.25
Nodes (8): categories, category, description, icon, slug, subcategories, name, slug

### Community 22 - "Companion JSON and Tooling"
Cohesion: 0.29
Nodes (6): Companion JSON Files, env.example / .env.local, Husky pre-commit lint-staged, interpolate(), npm Scripts (dev, build, lint, format, setup, index-content), VITE_GOVERNMENT_NAME

### Community 23 - "Legislative Index"
Cohesion: 0.29
Nodes (6): description, layout, pages, description, name, title

### Community 24 - "Vite Build Config"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.0.0, vite@^8.1.5, @vitejs/plugin-react@^6.0.4, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 25 - "Vercel Config"
Cohesion: 0.29
Nodes (6): buildCommand, devCommand, framework, installCommand, outputDirectory, rewrites

### Community 26 - "Further Docs Links"
Cohesion: 0.33
Nodes (5): CONTENT-GUIDE.md, CONTENT-MANAGEMENT.md, DEPLOYMENT-GUIDE.md (Vercel), STARTER-KIT-README.md, vercel.json + terraform/

### Community 27 - "Departments Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 28 - "Agriculture Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 29 - "Business Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 30 - "Disaster Prep Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 31 - "Education Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 32 - "Environment Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 33 - "Waste Disposal Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 34 - "Health Services Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 35 - "Housing Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 36 - "Infrastructure Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 37 - "Social Welfare Index"
Cohesion: 0.40
Nodes (4): pages, description, name, slug

### Community 38 - "Lint-Staged Rules"
Cohesion: 0.30
Nodes (5): allowScripts, fsevents@2.3.3, lint-staged, *.{js,jsx,ts,tsx}, *.{json,css,md}

### Community 39 - "Language Switcher"
Cohesion: 0.40
Nodes (3): lucide-react@^0.575.0, lucide-react, languages

### Community 40 - "Services Categories YAML"
Cohesion: 0.40
Nodes (5): categories, category, description, icon, slug

## Ambiguous Edges - Review These
- `government.yaml` → `government.yaml government info config`  [AMBIGUOUS]
  STARTER-KIT-README.md · relation: conceptually_related_to
- `Adding new languages (src/i18n/languages.ts)` → `i18next Internationalization (HttpBackend)`  [AMBIGUOUS]
  STARTER-KIT-README.md · relation: conceptually_related_to

## Knowledge Gaps
- **98 isolated node(s):** `#root mount + /src/main.tsx module script`, `@bettergov/kapwa Component Library`, `Keep a Changelog / Semantic Versioning`, `Migration react-router-dom v7 to react-router v8`, `Tailwind CSS v4 Migration` (+93 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 266 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `YAML + Markdown Content System` connect `Category Registration` to `README and Docs Index`, `Changelog and Releases`, `Further Docs Links`, `Shared Markdown Parsing`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **What connects `#root mount + /src/main.tsx module script`, `@bettergov/kapwa Component Library`, `Keep a Changelog / Semantic Versioning` to the rest of the system?**
  _98 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home UI Components` be split into smaller, more focused modules?**
  _Cohesion score 0.06750700280112044 - nodes in this community are weakly interconnected._
- **Why does `js-yaml` connect `Runtime Dependencies` to `Home UI Components`, `Dev Tooling Dependencies`, `Content Indexing Script`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `Changelog and Releases` be split into smaller, more focused modules?**
  _Cohesion score 0.04964539007092199 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `government.yaml` and `government.yaml government info config`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Adding new languages (src/i18n/languages.ts)` and `i18next Internationalization (HttpBackend)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._