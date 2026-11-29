# Graph Report - cgb-website  (2026-11-29)

## Corpus Check
- Corpus is ~35,876 words - fits in a single context window. You may not need a graph.

## Summary
- 641 nodes · 1069 edges · 47 communities (40 shown, 7 thin omitted)
- Extraction: 95% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.8)
- Token cost: 286,917 input · 0 output

## Community Hubs (Navigation)
- Home UI Components
- Changelog and Releases
- Business Permit Services
- App Shell and i18n
- Content Indexing Script
- Runtime Dependencies
- Headings and Theme UI
- App TS Config
- Dev Tooling Dependencies
- Node TS Config
- Child Health and Daycare
- Meilisearch Search Docs
- Waste Management Services
- Deployment Guide
- Starter Kit Audit
- ESLint Config
- Package Metadata
- NPM Scripts
- Executive Office Content
- Starter Kit README
- YAML Category Loader
- Government Categories YAML
- Legislative Index
- Vite Build Config
- Data Management Docs
- Vercel Config
- Services Categories YAML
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
- Terraform S3 Hosting
- Tailwind Typography
- Lint-Staged Rules
- Root TS Config
- Format Script
- Template Logos
- Empty Market Stalls Page

## God Nodes (most connected - your core abstractions)
1. `Document()` - 21 edges
2. `cn()` - 19 edges
3. `compilerOptions` - 19 edges
4. `compilerOptions` - 17 edges
5. `Local Government Website Starter Kit README` - 17 edges
6. `react` - 16 edges
7. `Container()` - 16 edges
8. `Deployment Guide for Local Government Websites` - 14 edges
9. `scripts` - 13 edges
10. `react-router` - 12 edges

## Surprising Connections (you probably didn't know these)
- `services.yaml structure (categories, category, slug, description, subcategories)` --semantically_similar_to--> `src/data/services.yaml service categories`  [INFERRED] [semantically similar]
  src/data/README.md → STARTER-KIT-README.md
- `markdownLoader.ts content loading utilities` --semantically_similar_to--> `scripts/index-content.mjs (npm run index-content)`  [INFERRED] [semantically similar]
  src/lib/README.md → docs/meilisearch.md
- `Content Design Principle: "If you ask, this is the info your LGU can give you"` --semantically_similar_to--> `Content Best Practices`  [INFERRED] [semantically similar]
  src/data/README.md → STARTER-KIT-README.md
- `Meilisearch env vars (VITE_MEILISEARCH_HOST, VITE_MEILISEARCH_SEARCH_KEY, MEILISEARCH_ADMIN_KEY)` --conceptually_related_to--> `VITE_ environment variables (VITE_GOVERNMENT_NAME, VITE_GOVERNMENT_TYPE, VITE_REGION, VITE_PROVINCE, VITE_WEBSITE_URL, VITE_CONTACT_*, social URLs)`  [INFERRED]
  docs/meilisearch.md → DEPLOYMENT-GUIDE.md
- `Index refresh automation (pre-commit hook, CI step)` --conceptually_related_to--> `CI/CD Pipeline (GitHub Actions lint+build then Vercel deploy)`  [INFERRED]
  docs/meilisearch.md → DEPLOYMENT-GUIDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Companion JSON Placeholder System across docs** — claude_companion_json_interpolation, content_guide_dynamic_placeholders, content_management_executive_json_example, changelog_v0_2_0 [INFERRED 0.95]
- **Content Authoring Documentation Set** — content_guide, content_management, readme_contribution_guidelines, content_management_github_web_editing [INFERRED 0.85]
- **People-first Task-first Design Vision** — inspiration_north_star, content_guide_content_principles, content_management_service_title_pattern, inspiration_consistent_service_pages [INFERRED 0.75]
- **Supported deployment platform options** — deployment_guide_vercel_deployment, deployment_guide_netlify_deployment, deployment_guide_github_pages_deployment, deployment_guide_traditional_web_hosting, deployment_guide_aws_s3_terraform [EXTRACTED 1.00]
- **Meilisearch indexing and search flow** — docs_meilisearch_index_content_script, docs_meilisearch_content_index, docs_meilisearch_search_page, docs_meilisearch_env_vars [EXTRACTED 1.00]
- **Typography theme rendering system** — src_lib_readme_typographytheme, src_lib_readme_typographythemes_registry, src_lib_readme_theme_switching, src_lib_readme_markdown_components [INFERRED 0.85]
- **Business permit lifecycle (register, renew, participate)** — content_services_business_apply_for_barangay_clearance_and_mayors_business_permits_business_partnership_setup, content_services_business_renew_permits_and_pay_local_business_taxes_renew_permits_guide, content_services_business_join_trade_fairs_business_expos_or_tourism_promotions_trade_fairs_guide, content_services_business_apply_for_barangay_clearance_and_mayors_business_permits_lapu_lapu_bplo, content_services_business_renew_permits_and_pay_local_business_taxes_business_one_stop_shop [INFERRED 0.75]
- **CENRO/barangay solid waste services under RA 9003** — content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_garbage_collection_schedules, content_services_garbage_waste_disposal_learn_proper_waste_segregation_and_disposal_methods_waste_segregation_guidelines, content_services_garbage_waste_disposal_report_illegal_dumping_or_waste_management_violations_report_illegal_dumping, content_services_garbage_waste_disposal_request_special_waste_collection_hazardous_materials_electronics_special_hazardous_ewaste_collection, content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_cenro, content_services_garbage_waste_disposal_check_garbage_collection_schedules_and_request_pickup_ra_9003 [INFERRED 0.85]
- **CHO and barangay health center primary care programs** — content_services_health_services_access_maternal_care_and_child_immunization_maternal_care_child_immunization, content_services_health_services_get_free_check_ups_basic_medicines_and_vaccines_free_health_services, content_services_health_services_join_health_programs_nutrition_dengue_control_tb_treatment_health_programs, content_services_health_services_access_maternal_care_and_child_immunization_city_health_office, content_services_health_services_access_maternal_care_and_child_immunization_barangay_health_center [INFERRED 0.85]

## Communities (47 total, 7 thin omitted)

### Community 0 - "Home UI Components"
Cohesion: 0.06
Nodes (59): lucide-react, CategoryGrid(), CategoryGridItem, getIcon(), GovernmentActivitySection(), GovernmentActivitySectionProps, ServicesSection(), CategoryPage() (+51 more)

### Community 1 - "Changelog and Releases"
Cohesion: 0.05
Nodes (44): @bettergov/kapwa Component Library, Keep a Changelog / Semantic Versioning, Meilisearch Content Search, Migration react-router-dom v7 to react-router v8, Tailwind CSS v4 Migration, Terraform AWS S3 Static Site Deployment, Release 0.1.0 (Kapwa, Tailwind v4, react-helmet-async), Release 0.2.0 (Government section, companion JSON) (+36 more)

### Community 2 - "Business Permit Services"
Cohesion: 0.05
Nodes (47): BIR Form 1903 registration, How to Set Up a Business Partnership, Community Tax Certificate (CTC), Employer registration (SSS, PhilHealth, Pag-IBIG), Lapu-Lapu City BPLO (Business Permit and Licensing Office), SEC eSPARC registration, Trade fair KPIs (foot traffic, conversion, AOV), Hoops Dome, Barangay Gun-ob (+39 more)

### Community 3 - "App Shell and i18n"
Cohesion: 0.08
Nodes (24): i18next@^26.3.6, i18next, react, react-i18next, react-router, App(), languages, Footer() (+16 more)

### Community 4 - "Content Indexing Script"
Cohesion: 0.09
Nodes (23): js-yaml@^5.2.2, meilisearch@^0.60.0, js-yaml, meilisearch, client, __dirname, extractDescription(), extractTitle() (+15 more)

### Community 5 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, clsx@^2.1.1, dotenv@^17.2.2, i18next-browser-languagedetector@^8.2.0, i18next-http-backend@^4.0.1, lucide-react@^0.575.0, nuqs@^2.6.0, react@^19.1.1 (+15 more)

### Community 6 - "Headings and Theme UI"
Cohesion: 0.17
Nodes (14): ThemeSelectorProps, DocumentHeading, extractHeadings(), nodeText(), slugify(), stripInlineMarkdown(), createMarkdownComponents(), ExtendedTheme (+6 more)

### Community 7 - "App TS Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+12 more)

### Community 8 - "Dev Tooling Dependencies"
Cohesion: 0.11
Nodes (19): devDependencies, husky@^9.1.7, lint-staged@^17.2.0, prettier@^3.6.2, tailwindcss@^4.0.0, tw-animate-css@^1.4.0, @types/node@^26.1.2, @types/react@^19.1.13 (+11 more)

### Community 9 - "Node TS Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+10 more)

### Community 10 - "Child Health and Daycare"
Cohesion: 0.16
Nodes (18): Barangay Daycare Center (ages 3-4), City Social Welfare and Development Office (CSWDO), Enroll Children in LGU Daycare or Preschool, DepEd Kindergarten Program (age 5), Barangay Health Centers, City Health Office (CHO), ECCD card, Expanded Program on Immunization (EPI) (+10 more)

### Community 11 - "Meilisearch Search Docs"
Cohesion: 0.17
Nodes (17): Meilisearch Setup and Integration, Meilisearch index named content, Meilisearch env vars (VITE_MEILISEARCH_HOST, VITE_MEILISEARCH_SEARCH_KEY, MEILISEARCH_ADMIN_KEY), scripts/index-content.mjs (npm run index-content), Meilisearch installation (Docker, binary, Meilisearch Cloud), URL query state via nuqs (/search?q=), Index refresh automation (pre-commit hook, CI step), /search page (debounced input, result cards with Service/Government badge) (+9 more)

### Community 12 - "Waste Management Services"
Cohesion: 0.21
Nodes (15): City Information Office, Barangay Hall / Environment Committee, City Environment and Natural Resources Office (CENRO), Check Garbage Collection Schedules and Request Pickup, Materials Recovery Facility (MRF), RA 9003 Ecological Solid Waste Management Act, Special bulk garbage pickup, Accredited haulers for business/industrial waste (+7 more)

### Community 13 - "Deployment Guide"
Cohesion: 0.16
Nodes (15): Deployment Guide for Local Government Websites, Automatic Deployments (production on main, previews on PRs/branches), CI/CD Pipeline (GitHub Actions lint+build then Vercel deploy), Environment-specific configs (.env.local, .env.staging, .env.production), GitHub Pages Deployment via GitHub Actions, Netlify Deployment, Performance Optimization (bundle analysis, CDN, compression, monitoring), Post-Deployment Tasks (+7 more)

### Community 14 - "Starter Kit Audit"
Cohesion: 0.14
Nodes (14): .env.local setup from .env.example, Service Page Structure template, Starter kit tech stack (React, TypeScript, Tailwind CSS, Lucide React, YAML, i18next, Vite), Local Government Website Starter Kit Summary, Audit Results: generic vs Lapu-Lapu City specific content, Configuration System (env vars, .env.example, setup script), Generic service content template, Deployment Strategy phases (core kit, content templates, advanced features) (+6 more)

### Community 15 - "ESLint Config"
Cohesion: 0.15
Nodes (12): eslint@^10.8.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.3, globals@^17.8.0, typescript-eslint@^8.65.0, eslint, @eslint/js (+4 more)

### Community 16 - "Package Metadata"
Cohesion: 0.15
Nodes (12): allowScripts, fsevents@2.3.3, @bettergov/kapwa@^1.2.4, react-dom@^19.1.1, postcss@^8.5.6, name, private, type (+4 more)

### Community 17 - "NPM Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, convert-yaml, dev, dev:yaml, format, format:check, index-content (+5 more)

### Community 18 - "Executive Office Content"
Cohesion: 0.23
Nodes (10): Invite the Mayor to Your Event, Mayor (chief executive of LGU), Mayoral History and Key Facts, Mayor's Community Assistance Program, Philippine National and Local Elections, Office of the Mayor, Sangguniang Panlungsod / Sangguniang Bayan, Vice Mayor (+2 more)

### Community 19 - "Starter Kit README"
Cohesion: 0.21
Nodes (12): Local Government Website Starter Kit README, Adding New Services workflow (content/services folder, index.yaml, markdown, services.yaml), betterlocalgov upstream repository (iyanski/betterlocalgov), CC0 License, Content Checklist, Contributing guide (content contributors and developers), Fork + upstream remote workflow, Government Branding (tailwind.config.js colors, logo, favicon, og-image) (+4 more)

### Community 20 - "YAML Category Loader"
Cohesion: 0.28
Nodes (7): PageListProps, categoryCache, CategoryData, CategoryIndexData, categoryIndexMap, loadCategoryIndex(), Subcategory

### Community 21 - "Government Categories YAML"
Cohesion: 0.22
Nodes (8): categories, category, description, icon, slug, subcategories, name, slug

### Community 22 - "Legislative Index"
Cohesion: 0.29
Nodes (6): description, layout, pages, description, name, title

### Community 23 - "Vite Build Config"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.0.0, vite@^8.1.5, @vitejs/plugin-react@^6.0.4, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 24 - "Data Management Docs"
Cohesion: 0.33
Nodes (4): Government Services Data Management README, Direct YAML loading via yamlLoader.ts (no conversion), services.yaml structure (categories, category, slug, description, subcategories), YAML formatting tips

### Community 25 - "Vercel Config"
Cohesion: 0.29
Nodes (6): buildCommand, devCommand, framework, installCommand, outputDirectory, rewrites

### Community 26 - "Services Categories YAML"
Cohesion: 0.33
Nodes (5): categories, category, description, icon, slug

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

### Community 38 - "Terraform S3 Hosting"
Cohesion: 0.40
Nodes (5): AWS S3 Static Hosting with Terraform, CloudFront CDN distribution (optional HTTPS), Terraform Outputs (website_url, bucket_name, bucket_arn, files_uploaded), terraform/README.md, terraform.tfvars configuration (aws_region, bucket_name, dist_folder_path, tags)

### Community 40 - "Lint-Staged Rules"
Cohesion: 0.67
Nodes (3): lint-staged, *.{js,jsx,ts,tsx}, *.{json,css,md}

## Ambiguous Edges - Review These
- `@bettergov/kapwa Component Library` → `UI Primitives (Section, Heading, Text, Card, ListItem, Breadcrumbs, ScrollToTop)`  [AMBIGUOUS]
  CHANGELOG.md · relation: conceptually_related_to

## Knowledge Gaps
- **74 isolated node(s):** `Migration react-router-dom v7 to react-router v8`, `Tailwind CSS v4 Migration`, `Keep a Changelog / Semantic Versioning`, `Services Content Tree (content/services)`, `Code Style (Prettier rules)` (+69 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 246 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `js-yaml` connect `Content Indexing Script` to `Package Metadata`, `YAML Category Loader`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `Migration react-router-dom v7 to react-router v8`, `Tailwind CSS v4 Migration`, `Keep a Changelog / Semantic Versioning` to the rest of the system?**
  _74 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home UI Components` be split into smaller, more focused modules?**
  _Cohesion score 0.06386554621848739 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App Shell and i18n` to `Package Metadata`, `Home UI Components`, `Runtime Dependencies`, `Headings and Theme UI`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Changelog and Releases` be split into smaller, more focused modules?**
  _Cohesion score 0.05389610389610389 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `NPM Scripts` to `Package Metadata`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `@bettergov/kapwa Component Library` and `UI Primitives (Section, Heading, Text, Card, ListItem, Breadcrumbs, ScrollToTop)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._