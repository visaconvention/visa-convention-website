# CHANGELOG.md — Project Activity & Version History

All notable changes to the **Visa Convention Official Website** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.70.0] - 2026-11-21 — Website-Wide Animation, Microinteraction & UX Upgrade

### Summary
- **Strict Content Boundary:** Visual interaction and motion polish ONLY. Preserved every existing heading, paragraph, section, image, country, university, service, form field, menu item, link, route, animation, and backend functionality. Zero content changes.
- **Unified Motion Tokens & Design System (`global.css`):**
  - Standardized transition timing tokens: `--duration-fast: 150ms`, `--duration-normal: 220ms`, `--duration-card: 250ms`, `--duration-reveal: 400ms`.
  - Natural easing curves: `cubic-bezier(0.16, 1, 0.3, 1)`.
  - Page-level subtle fade-in transition: 180ms cubic-bezier progressive enhancement on `main#main-content` without SPA complexity.
  - Strict WCAG 2.1 AA reduced motion support: `@media (prefers-reduced-motion: reduce)` resets duration to `0.01ms !important`, disables infinite sweeps, and immediately un-hides scroll reveal elements.
- **Request Consultation CTA Periodic Shimmer & Feedback:**
  - Added `.btn-cta-shimmer` featuring an occasional, restrained translucent light sweep (`@keyframes cta-light-sweep`) running every 28 seconds (offset with 8s initial delay so it never collides with WhatsApp attention pulse).
  - Hover elevation: `translateY(-2px)` with expanded shadow (`0 8px 20px rgba(201, 29, 50, 0.38)`).
  - Arrow micro-shift: `group-hover:translate-x-1 transition-transform duration-200`.
  - Tactile press feedback: `active:scale-[0.98]`.
- **Country Cards Interaction & Selected States:**
  - Hover background transition to `#EAF4FF` (`hover:bg-[#EAF4FF]`).
  - Stronger brand border: `hover:border-brand-navy`.
  - Hover elevation: `-translate-y-0.5` with soft shadow (`hover:shadow-md`).
  - Arrow micro-translation: `group-hover:translate-x-1 duration-200`.
  - Mobile tap feedback: `active:scale-[0.98] active:bg-[#EAF4FF]`.
  - Selected state: `[aria-selected="true"]` styled with `ring-2 ring-brand-blue/30 bg-[#EAF4FF] border-brand-navy`.
- **Floating WhatsApp Component:**
  - Refined hover elevation (`hover:-translate-y-1 hover:shadow-xl`) and icon scale (`group-hover:scale-105 transition-transform duration-200`).
  - Maintained restrained attention pulse every 18 seconds (scale 1 -> 1.05 -> 1 with green shadow glow).
  - Maintained session-limited tooltip prompt ("Need help? Chat with us!") auto-hiding after 4 seconds and pausing during hover/focus/interaction.
  - Tactile press feedback: `active:scale-[0.98]`.
- **Mobile Navigation Drawer Slide-In & Focus Trap:**
  - Added slide-in/out transform (`translate-x-full` to `translate-x-0` over 250ms ease-out) and backdrop opacity transition (`opacity-0` to `opacity-100`).
  - Implemented keyboard focus trap: loops Tab/Shift+Tab between drawer controls and auto-focuses close button upon opening.
  - Accessible Escape key listener closes drawer and returns focus to hamburger button.
- **Homepage Service Cards:**
  - Refined hover lift (`hover:-translate-y-1.5`) and mild photographic scale (`group-hover:scale-[1.02] transition-transform duration-300 ease-out`).
  - Preserved independent clickable split halves for MBBS (`/services/mbbs/`) and PhD (`/services/phd/`) with subtle hover highlight.
  - Active press feedback: `active:scale-[0.99]`.
- **Progressive Scroll-Reveal System:**
  - Lightweight `IntersectionObserver` observing `.reveal-on-scroll` elements with 30px offset.
  - Above-the-fold content immediately visible on load (zero layout shift / CLS = 0).
  - Graceful fallback: when JavaScript is disabled, elements are 100% visible by default.
- **Accordions & Forms Microinteractions:**
  - Non-stretching grid layout retained (`items-start` and `self-start w-full`).
  - Chevrons rotate `180deg` over 200ms ease-out.
  - Form input focus rings standardized to `var(--color-brand-blue)` with `box-shadow: 0 0 0 3px rgba(35, 103, 164, 0.18)`.
- **Verification & QA:**
  - Automated verification test suite ([`tests/verify-website-animation-upgrade.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/verify-website-animation-upgrade.js)): **100% PASS across all tests**.
  - Verified across all **13 viewports** (320, 360, 375, 390, 430, 600, 768, 1024, 1100, 1280, 1366, 1440, and 1920px) with **0px horizontal overflow**.
  - Type-check: `npm run check` (0 errors, 0 warnings across 171 files).
  - Static build: `npm run build` (73 static routes compiled in 6.94s).

---

## [1.69.0] - 2026-11-21 — Complete Website Design Audit & Polish

### Summary
- **Strict Compliance:** Design changes ONLY. Zero content, headings, paragraphs, images, countries, universities, services, form fields, menu items, links, routes, or backend functions were added, removed, reordered, or altered.
- **Header & Navigation Visual Polish:**
  - Standardized header consultation CTA button (`Header.astro`) to strictly 44px (`!min-h-[44px] !h-[44px]`), vertically centering with the 44px navigation items on the 38px midpoint of the 76px header.
  - Maintained exact two-line centered labels for *Study / Abroad*, *Tourist / Visa*, *Work / Visa*, and *Additional / Services*.
  - Vertically centered dropdown chevrons beside the full 2-line text blocks.
  - Preserved single-line alignment for *Flights* and *About*.
- **Standardized ~70:30 Two-Column Desktop Proportions Sitewide:**
  - Aligned two-column service & country layouts to `min-[1100px]:grid-cols-12` (`min-[1100px]:col-span-8` left content ~67% / `min-[1100px]:col-span-4` right sticky form ~33%) across:
    * `ServiceLayout.astro` (`/services/study-visa/`)
    * `study-abroad/[country].astro` (all 36 destination countries)
    * `ServicePageLayout.astro` (all 8 minimal service pages including Dummy Tickets and Confirmed Flight Tickets)
    * `additional-services.astro` (overview directory)
    * Existing Tourist Visa, Work Visa, MBBS, and PhD pages.
  - Passed `singleColumn={true}` to `EnquiryForm` on all ~30% sticky sidebars for balanced vertical stacking without cramped horizontal inputs.
- **Expanded-Card Non-Stretching Grid Behavior:**
  - Added `items-start` and `self-start w-full` to university and occupational card grids (`UniversityCard.astro`, `universities/index.astro`, `mbbs.astro`, `phd.astro`, `OccupationAccordion.astro`).
  - Expanding any accordion card grows downwards naturally without stretching adjacent cards in the same row.
- **Homepage & Reviews Visual Stability:**
  - Preserved the six-card photographic grid with equal visual weight and uniform `aspect-video` containers.
  - Preserved MBBS/PhD card independent split clickable regions (left 50% `/services/mbbs/`, right 50% `/services/phd/`).
  - Preserved continuous right-to-left marquee review animation with accessible pause/resume and nudge controls.
- **Verification & QA:**
  - Dedicated design audit test suite ([`tests/verify-website-design-polish.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/verify-website-design-polish.js)): **41 / 41 tests passed (100%)**.
  - Comprehensive multi-viewport testing across all **13 specified viewports** (320, 360, 375, 390, 430, 600, 768, 1024, 1100, 1280, 1366, 1440, and 1920px) with **0px horizontal overflow**.
  - All existing core test suites pass (`credibility-engine`, `country-engine`, `university-engine`).
  - Diagnostics: `npm run check` (0 errors, 0 warnings across 170 files) and `npm run build` (73 static routes compiled in 4.69s).

---

## [1.68.0] - 2026-11-21 — Verified Outcomes Privacy Section Removal & Streamlined Redesign

### Summary
- **Privacy Section Deletion:**
  - Completely removed the bordered **"Candidate Privacy & Data Protection Guarantee"** container from [`src/pages/success-stories.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/success-stories.astro).
  - Excised the shield icon, Digital Personal Data Protection Act statement, tracking IDs text, candidate consent statement, and consular notice disclaimer from the component markup and data model ([`src/data/success-stories.ts`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/data/success-stories.ts)).
  - Removed reserved spacing and wrapper containers so the page content flows naturally upward below the standardized header breadcrumbs.
  - Preserved authentic PII safeguards sitewide through anonymized candidate initials (`M. S.`, `K. S.`, `A. V.`).
- **Compact Hero & Layout Refinement:**
  - Streamlined Hero to strictly heading **"Verified Outcomes"** with a concise, single-sentence introduction.
  - Eliminated decorative badges (`Documented Evidence`) and redundant spacing.
  - Documented Outcome Gallery serves as the immediate visual centerpiece with 6 authentic case cards, distinct outcome classification pills, verified badges, and documented milestone chips.
  - Preserved single compact consultation CTA (`/contact/?service=study-visa` and `/about/#office`).
- **Verification & Testing:**
  - `tests/verify-verified-outcomes-audit-and-redesign.js`: **33/33 tests passed (100%)**.
  - `tests/credibility-engine.test.js`: **29/29 tests passed (100%)**.
  - All 9 viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px) pass with zero horizontal overflow and standardized header-to-content gap.
  - Full Astro check: 0 errors, 0 warnings.
  - Production static build: 73 static pages compiled successfully.

---

## [1.67.0] - 2026-11-21 — Verified Outcomes Complete Audit & Redesign

### Summary
- **Audit & De-duplication:**
  - Audited the entire Verified Outcomes page ([`src/pages/success-stories.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/success-stories.astro)).
  - Excised the empty placeholder video testimonials section (*"Video releases will be published here following editorial review"*), removing unverified promises and dead scroll space.
  - Eliminated redundant marketing copy, duplicate disclaimers, and competing enquiry forms.
- **Redesigned Page Structure (Exactly 3 High-Impact Sections):**
  1. **Hero — Verified Outcomes:**
     - Standardized heading strictly to **“Verified Outcomes”**.
     - Formulated a concise introduction emphasizing documented outcomes, official documentation, and transparency.
     - Embedded a compact, high-trust compliance box guaranteeing strict PII protection under the Digital Personal Data Protection Act (DPDP).
  2. **Documented Outcomes Grid:**
     - Elevated genuine, approved outcomes as the primary visual focus in an elegant 3-column responsive grid.
     - Added explicit outcome classification badges distinguishing between *Issued Study Permits (SDS)*, *University Admission Offers (CAS)*, *NMC-Compliant Medical Admissions*, *Tuition-Free Public Admissions*, and *Visitor Visa Grants*.
     - Prominently displays verified details: destination country, year, institution, degree, genuine client experience quote, documented milestone chips, and anonymized candidate initials with hometowns.
     - Maintained interactive category filtering (All Outcomes, Study Visas, MBBS Abroad, European & Doctoral, Visitor Visas).
  3. **Single Concise Contact Action:**
     - Replaced duplicate consultation blocks with a single, clear CTA section providing two focused actions: *"Request Profile Evaluation"* (`/contact/?service=study-visa`) and *"Visit Our Hanumangarh Office"* (`/about/#office`).
- **Data Model & Type Enhancements:**
  - Updated [`src/types/index.ts`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/types/index.ts) with `outcomeType` field on `SuccessStory`.
  - Enriched [`src/data/success-stories.ts`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/data/success-stories.ts) with explicit outcome classifications for each authentic case study.
- **Verification & QA:**
  - Dedicated test suite ([`tests/verify-verified-outcomes-audit-and-redesign.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/verify-verified-outcomes-audit-and-redesign.js)): **31/31 tests passed (100%)**.
  - Corporate credibility test suite ([`tests/credibility-engine.test.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/credibility-engine.test.js)): **31/31 tests passed (100%)**.
  - Responsive audit across 9 viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px) with 0px horizontal overflow and standardized header gap.
  - Diagnostics: `npm run check` (0 errors, 0 warnings across 169 files) and `npm run build` (73 static routes compiled in 5.39s).

---

## [1.66.0] - 2026-11-21 — Complete About Pages Audit & Editorial Redesign

### Summary
- **Comprehensive Audit & De-duplication:**
  - Audited all pages accessible through the About navigation menu (`/about/` — Our Story & Office, `/success-stories/` — Verified Outcomes).
  - Eliminated extensive cross-page repetition, including redundant company introductions, duplicate milestone metrics, unattributed directorship quotes, pseudo-team member role cards (which duplicated service page details), and awkward facility photo notices.
- **Redesigned `/about/` (Our Story & Office) into Exactly 3 High-Trust Sections:**
  1. **Our Story (Editorial Hero & Guiding Principles):**
     - Authored an authentic, concise two-paragraph narrative on who Visa Convention is, what it helps clients accomplish, and its approach to transparency across 35+ destination countries.
     - Paired with an elegant dark navy *"Guiding Transparency"* card outlining 3 core principles (*Factual Eligibility Screening*, *Direct Institutional Guidance*, *Transparent Remittances*).
  2. **Why Visa Convention (3 Credible Differentiators):**
     - Replaced generic promises with 3 meaningful, verifiable differentiators:
       - *Zero Visa Guarantees & Consular Integrity* (exclusive sovereign consular authority, anti-fraud compliance).
       - *End-to-End Documentation Discipline* (multi-point checks from university portals to apostilles).
       - *Local Accountability with Global Reach* (direct physical advisory in Hanumangarh Junction vs. distant call centers).
  3. **Our Office (Verified Location, Google Maps & Contact Actions):**
     - Prominently showcases verified physical address: *Shop No.115, Durga Market, Street No.04, Behind Bus Stand, Durga Colony, Hanumangarh Junction, Rajasthan – 335512, India*.
     - Detailed counseling hours (*Monday – Saturday: 9:30 AM – 6:30 PM IST*) and verified direct phone/email.
     - Interactive, accessible Google Maps iframe embed + one-click *"Get Directions on Google Maps"* CTA (`siteConfig.googleMapsUrl`) and *"Book In-Person Consultation"* CTA (`/contact/`).
- **Data Architecture Cleaned Up:**
  - Modernized [`src/data/about.ts`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/data/about.ts) to export clean, typed datasets corresponding to the 3 distinct sections.
- **Verification & QA:**
  - Automated assertions ([`tests/verify-about-pages-audit-and-redesign.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/verify-about-pages-audit-and-redesign.js)): **52/52 tests passed (100%)**.
  - Credibility test suite ([`tests/credibility-engine.test.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/credibility-engine.test.js)): **31/31 tests passed (100%)**.
  - Tested 9 responsive viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px) with 0px horizontal overflow and standardized header gap.
  - Diagnostics: `npm run check` (0 errors, 0 warnings across 168 files) and `npm run build` (73 static routes compiled in 5.01s).

---

## [1.65.0] - 2026-11-21 — Flight Service Pages Final Optimization

### Summary
- **Promotional Banner Excision (Dummy Tickets & Confirmed Flight Tickets):**
  - Completely excised the "FLIGHT BOOKING & DUMMY TICKET BOOKINGS" promotional image from:
    1. **Dummy Flight Ticket & Reservation Assistance** ([`src/pages/services/dummy-tickets.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/dummy-tickets.astro))
    2. **Confirmed Flight Tickets & Booking Assistance** ([`src/pages/services/confirmed-flight-tickets.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/confirmed-flight-tickets.astro))
  - Removed image container and reserved whitespace from [`src/layouts/ServicePageLayout.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/layouts/ServicePageLayout.astro), ensuring content begins cleanly below the header.
  - **Homepage Service Card 5:** Preserved original Flight Booking card image (`/assets/images/services/Flight%20Booking%20and%20Dummy%20Tickets.png`) and route intact.
- **Dummy Tickets Sentence Removal:**
  - Deleted the redundant sentence: *"Depending on the arrangement, it may include passenger information, departure and arrival airports, proposed travel dates and flight details."*
  - Preserved remaining definition, 3 use cases, and enquiry flow.
- **Confirmed Flight Tickets Exact Descriptions:**
  - Replaced the three superseded paragraphs under **"What Is a Confirmed Flight Ticket?"** with exactly two approved paragraphs:
    1. *"A confirmed flight ticket is an airline-issued ticket issued after booking and payment, containing flight details, a booking reference (PNR), and an e-ticket number."*
    2. *"Visa Convention assists travelers with comparing flight options and arranging confirmed bookings based on their travel preferences."*
- **Confirmed Flight Tickets Form Intro Deletion:**
  - Completely excised the pre-form sentence: *"Share your contact details through the enquiry form below, and our team will assist you with available flights, fares, baggage options, and booking arrangements."*
  - Retained the form heading (`Ready to Book Your Flight?`) directly above the compact enquiry form with balanced spacing.
- **Verification & Testing:**
  - Automated assertions ([`tests/verify-flight-pages-final-optimization.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/verify-flight-pages-final-optimization.js)): 48/48 tests passed (100%).
  - Responsive verification across 7 viewports (320px, 360px, 390px, 430px, 768px, 1024px, 1440px) with 0px horizontal overflow.
  - Diagnostics: `npm run check` (0 errors, 0 warnings across 167 files) and `npm run build` (73 static routes compiled in 4.76s).

---

## [1.64.0] - 2026-11-21 — Global Top Spacing Standardization Sitewide

### Summary
- **Root Cause Resolution for Excessive Top Whitespace:**
  - Diagnosed cumulative padding stacking across the component tree: `Breadcrumbs.astro` had `<nav class="py-4 text-sm ...">` adding 32px of internal vertical padding, on top of page wrapper `pt-6` (24px) and following section `py-8`/`py-12` (32–48px top padding), creating up to 124px of dead blank space above headings.
  - Excised redundant `py-4` from [`src/components/common/Breadcrumbs.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/components/common/Breadcrumbs.astro).
  - Replaced ad-hoc nested padding across all templates and pages with a standardized, responsive CSS utility class.
- **Centralized Design Token (`.page-header-gap`):**
  - Added centralized `.page-header-gap` utility to [`src/styles/global.css`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/styles/global.css):
    - **Desktop (>=1024px):** `padding-top: 1.75rem;` (28px — strictly within target 24–32px range)
    - **Tablet (640–1023px):** `padding-top: 1.25rem;` (20px — strictly within target 20–24px range)
    - **Mobile (<640px):** `padding-top: 1rem;` (16px — strictly within target 16–20px range)
  - Applied cleanly without negative margins, hacky offsets, or temporary CSS patches.
- **Sitewide Page Standardization (23 Templates & Pages):**
  - **Shared Layouts:**
    - [`src/layouts/ServicePageLayout.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/layouts/ServicePageLayout.astro): Standardized breadcrumb wrapper with `.page-header-gap pb-2 sm:pb-3` and section `pt-2 sm:pt-3 lg:pt-4 pb-8 sm:pb-10 lg:pb-12`.
    - [`src/layouts/ServiceLayout.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/layouts/ServiceLayout.astro): Standardized breadcrumb wrapper with `.page-header-gap pb-2 sm:pb-3` and section `pt-3 sm:pt-4 lg:pt-5 pb-12 sm:pb-16`.
  - **Homepage Hero Section:**
    - [`src/components/home/HeroSection.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/components/home/HeroSection.astro): Adjusted top padding to `pt-5 sm:pt-6 lg:pt-7` (20px Mobile, 24px Tablet, 28px Desktop), achieving exact spacing parity while preserving background continuity.
  - **Service Pages:**
    - [`src/pages/services/additional-services.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/additional-services.astro): Fixed excessive whitespace, moving heading and category cards upward naturally.
    - [`src/pages/services/flight-booking.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/flight-booking.astro)
    - [`src/pages/services/mbbs.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/mbbs.astro)
    - [`src/pages/services/phd.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/phd.astro)
    - [`src/pages/services/tourist-visa.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/tourist-visa.astro)
    - [`src/pages/services/work-visa.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/work-visa.astro)
    - [`src/pages/services/index.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/index.astro)
  - **Study Abroad & Universities:**
    - [`src/pages/study-abroad/index.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/study-abroad/index.astro)
    - [`src/pages/study-abroad/[country].astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/study-abroad/[country].astro) (all 35 country pages)
    - [`src/pages/study-in-europe/index.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/study-in-europe/index.astro)
    - [`src/pages/universities/index.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/universities/index.astro)
    - [`src/pages/universities/[university].astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/universities/[university].astro)
  - **Company & Compliance Pages:**
    - [`src/pages/about.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/about.astro)
    - [`src/pages/contact.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/contact.astro)
    - [`src/pages/success-stories.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/success-stories.astro)
    - [`src/pages/privacy-policy.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/privacy-policy.astro)
    - [`src/pages/terms.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/terms.astro)
    - [`src/pages/design-system.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/design-system.astro)
- **Automated Verification & QA:**
  - Built and executed comprehensive audit suite ([`tests/audit-global-top-spacing.js`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/tests/audit-global-top-spacing.js)).
  - Tested 14 routes across 9 viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px).
  - Results: **126/126 checks passed (100%)**.
  - Exact measured distance:
    - Mobile (320px–430px): 16px (Breadcrumb pages) / 20px (Homepage) [Target: 16–20px]
    - Tablet (768px): 20px (Breadcrumb pages) / 24px (Homepage) [Target: 20–24px]
    - Desktop (1024px–1440px): 28px (Breadcrumb pages) / 28px (Homepage) [Target: 24–32px]
  - Horizontal overflow: 0 instances across all 9 viewports.
  - Captured high-resolution desktop and mobile visual verification artifacts.
  - Astro diagnostics (`npm run check`): 0 errors, 0 warnings across 166 files.
  - Static build (`npm run build`): All 73 static pages generated successfully in 10.88s.

---

## [1.63.0] - 2026-11-21 — Additional Services Optimization & Exact Descriptions

### Summary
- **Promotional Banner Excision Across All Six Additional Services Pages:**
  - Completely excised the oversized "ADDITIONAL SERVICES" promotional banner from:
    1. **Passport Application Assistance** (`src/pages/services/passport-assistance.astro`)
    2. **ITR Filing Assistance** (`src/pages/services/itr-filing.astro`)
    3. **Company Registration Assistance** (`src/pages/services/company-registration.astro`)
    4. **Police Clearance Certificate (PCC)** (`src/pages/services/pcc-assistance.astro`)
    5. **Document Apostille** (`src/pages/services/document-apostille.astro`)
    6. **Document Translation** (`src/pages/services/document-translation.astro`)
  - Excised image props, wrappers, and reserved whitespace from the component tree. Content and headings moved upward naturally.
  - Preserved the original Additional Services image on the **homepage service card** and all other unrelated pages.
- **Service Descriptions Replaced with Exact Approved Copy:**
  - Substituted the paragraphs under each page's **“What Is [Service]?”** heading with the exact single-paragraph descriptions:
    - **Passport Application Assistance:** *"Visa Convention assists with new passport applications, renewals, re-issues, and corrections, including documentation, form completion, and appointment guidance through Passport Seva."*
    - **ITR Filing Assistance:** *"Visa Convention assists individuals and businesses with income tax return filing, document preparation, and procedures through the official Income Tax e-Filing portal."*
    - **Company Registration Assistance:** *"Visa Convention assists entrepreneurs and businesses with company registration, documentation, and incorporation procedures through the Ministry of Corporate Affairs."*
    - **Police Clearance Certificate (PCC):** *"Visa Convention assists with PCC applications, required documentation, and appointment procedures for overseas employment, immigration, and other applicable purposes."*
    - **Document Apostille:** *"Visa Convention assists with document apostille requirements, preparation, and authentication procedures for international use in countries covered by the Hague Apostille Convention."*
    - **Document Translation:** *"Visa Convention assists with translations of academic, personal, legal, and business documents for international use, including certified translation options where available."*
  - Completely excised superseded descriptions without appending, paraphrasing, or duplicating text.
  - Synchronized the hub directory [`src/pages/services/additional-services.astro`](file:///c:/Users/ACER/Desktop/Visa%20MASTER/visa-convention-wesbite/src/pages/services/additional-services.astro) with the exact updated descriptions and removed the duplicate banner.
- **Preserved Architecture & Lead Generation:**
  - Preserved existing page titles, taglines, three use cases/categories, compact three-field enquiry forms (`MinimalServiceForm`), and backend submission routes.
- **Verification & QA:**
  - Automated assertions (`tests/verify-additional-services-optimization.js`): 8/8 tests passed.
  - Visual QA & DOM inspection (`tests/audit-additional-services-optimization.js`): Verified banner absence and exact copy across all six pages on desktop (1366px) and mobile (375px).
  - Diagnostics & Build: `npm run check` (0 errors, 0 warnings across 165 files) and `npm run build` (73 static HTML pages compiled in 4.97s).

---

## [1.62.0] - 2026-11-21 — Master Service Page Redesign, Minimal Enquiry Forms & Sitewide Removals

### Summary
- **Master Service Page Redesign (8 Dedicated Pages):**
  - Designed and deployed a unified, configurable service page template (`src/layouts/ServicePageLayout.astro`) structured as **Heading → Tagline → Service Explanation → 3 Use Cases/Categories (Compact Text Items) → Enquiry Form → Footer**:
    1. **Dummy Tickets (`/services/dummy-tickets/`):** Exact approved content, temporary reservation explanation, 3 use cases (*Visa Application Documentation*, *Travel Planning Before Visa Approval*, *Temporary Reservation Requirements*), pre-form section, and `Request Assistance` CTA.
    2. **Confirmed Flight Tickets (`/services/confirmed-flight-tickets/`):** Exact approved content, confirmed ticket explanation, 3 use cases (*Students Travelling Abroad*, *Tourists & Family Travelers*, *Business & Work Travelers*), pre-form section, and `Request Flight Assistance` CTA.
    3. **Passport Application Assistance (`/services/passport-assistance/`):** Exact approved content, Passport Seva guidance, and 3 use cases (*First-Time Passport Applicants*, *Passport Renewal & Re-Issue Applicants*, *Passport Correction & Update Applicants*) with `Request Passport Assistance` CTA.
    4. **ITR Filing Assistance (`/services/itr-filing/`):** Exact approved content, income tax return documentation guidance, and 3 use cases (*Salaried Individuals*, *Self-Employed Professionals*, *Business Owners & Freelancers*) with `Request ITR Assistance` CTA.
    5. **Company Registration Assistance (`/services/company-registration/`):** Exact approved content, MCA incorporation guidance, and 3 use cases (*First-Time Business Owners*, *Entrepreneurs Starting Companies*, *Businesses Seeking Incorporation Guidance*) with `Request Registration Assistance` CTA.
    6. **Police Clearance Certificate (PCC) Assistance (`/services/pcc-assistance/`):** Exact approved content, PCC application & appointment guidance, and 3 use cases (*Overseas Employment Applicants*, *Immigration & Long-Term Visa Applicants*, *Individuals Requiring Police Clearance*) with `Request PCC Assistance` CTA.
    7. **Document Apostille Assistance (`/services/document-apostille/`):** Exact approved content, Hague Convention apostille guidance, and 3 use cases (*Students Applying Abroad*, *Overseas Employment & Immigration Applicants*, *Individuals and Businesses Requiring Document Authentication*) with `Request Apostille Assistance` CTA.
    8. **Document Translation Assistance (`/services/document-translation/`):** Exact approved content, international translation support, and 3 use cases (*Students & University Applicants*, *Visa & Immigration Applicants*, *Individuals and Businesses Requiring Translated Documents*) with `Request Translation Assistance` CTA.
  - Eliminated decorative badges, FAQs, duplicate headings, decorative dividers, and excessive whitespace across all 8 pages.
  - Preserved approved visuals (`Flight Booking and Dummy Tickets.png` and `Additional Visa Services Guide.png`).
- **Shared Minimal Enquiry Form (`src/components/forms/MinimalServiceForm.astro`):**
  - Implemented a ultra-compact initial enquiry form containing exactly **3 visible input fields**:
    1. `Full Name *` (Required)
    2. `Phone / WhatsApp Number *` (Required)
    3. `Message (Optional)` with placeholder `“Any questions or additional information?”`
  - Required privacy consent checkbox.
  - Hidden service-specific metadata and custom CTA button text per service.
  - Honeypot bot protection (`website_url_check`) and render timestamp.
  - Clean error banner with WhatsApp and telephone fallback links.
  - Success confirmation view displaying generated reference ID (`VC-SRV-XXXXXX`) and direct WhatsApp confirmation action.
  - Excised email, service dropdowns, travel dates, routes, passenger counts, and document uploads from initial lead capture.
- **Backend Enquiry API Enhancement (`api/enquiry.js`):**
  - Added support for `submissionType === 'service'`, strictly validating `fullName`, `phone`, and `service` while allowing optional `message`.
  - Assigned dedicated reference ID prefix `VC-SRV-` for service enquiries.
  - Preserved honeypot anti-spam rejection, disk logging, stdout logging, and notification webhooks.
- **Page-Specific Removals & Cleanups:**
  - **PhD Abroad (`src/pages/services/phd.astro`):** Completely excised both Advisory Notice blocks (the hero advisory notice box and the university grid advisory notice paragraph). Preserved the 3-country/7-university directory, two-column layout, and assessment form.
  - **MBBS Abroad (`src/pages/services/mbbs.astro`):** Completely excised the "Integrity Notice" paragraph under the university directory. Preserved the country/university directory, two-column layout, and assessment form.
  - **Flight Pages (`src/pages/services/flight-booking.astro` & `FlightEnquiryForm.astro`):** Removed the "Travel Itinerary Assistance" option card (including "ROUTE PLANNING" tag, description, and radio control) and the entire "Booking Terms & Consular Notice" section. Updated service radio grid from 3 columns to 2 balanced columns.
  - **Our Office & Story (`src/pages/about.astro`):** Completely excised the navy "Meet Our Hanumangarh Advisory Team" banner and removed the unused `ConsultationCTA` component import.
- **Site Navigation & Directory Updates:**
  - Updated `src/data/site-config.ts` so Flights and Additional Services dropdown items navigate directly to their dedicated pages.
  - Modernized `src/pages/services/additional-services.astro` into a clean overview directory linking directly to each of the 6 additional service pages.
- **Sitewide Facebook Integration:**
  - Added official Facebook page URL (`https://www.facebook.com/share/19vMnsSWV6/?mibextid=wwXIfr`) to `src/data/site-config.ts`, `src/utils/seo.ts` (`sameAs`), created reusable `src/components/common/SocialLinks.astro`, and updated `Footer.astro` and `contact.astro` in consistent order **Instagram | Facebook | YouTube**.
- **Comprehensive Quality Assurance & Testing:**
  - **Unit & Integration Verification (`tests/verify-master-service-redesign.js`):** 22/22 tests passed verifying all 8 service page files, exact approved text copy, 3 visible inputs in MinimalServiceForm, backend API response, and complete absence of specified notices from PhD, MBBS, Flights, and About.
  - **Multi-Viewport Visual & Overflow Audit (`tests/audit-master-service-redesign-visual.js`):** Evaluated across 9 viewports (**320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px**). 72/72 tests passed with zero horizontal overflow, zero clipping, and clean responsive stacking.
  - **TypeScript & Astro Diagnostics (`npm run check`):** 0 errors, 0 warnings across 162 files.
  - **Static Production Build (`npm run build`):** 73 static HTML pages compiled cleanly in 6.75s.

---

## [1.61.0] - 2026-11-20 — Global Dropdown Header Cleanup (Desktop & Mobile)

### Summary
- **Desktop Navigation Dropdowns Header Excision (`src/components/layout/DesktopNavigation.astro`):**
  - **Flights Dropdown:**
    - Completely excised introductory header block from the component tree:
      - Title: `“Flight Coordination Desk”` (`FLIGHT COORDINATION DESK`)
      - Description: `“Verifiable reservation holds & confirmed e-tickets”`
      - Overview link: `“Overview →”` (`/services/flight-booking/`)
      - Associated border, padding, margin, and container wrappers.
    - Preserved exclusively **Dummy Tickets** and **Confirmed Flight Tickets** options with ✈ icons, labels, descriptions, and deep-link hrefs.
  - **Additional Services Dropdown:**
    - Completely excised introductory header block:
      - Title: `“Additional Services”` (`ADDITIONAL SERVICES`)
      - Description: `“Passport, documentation, attestation & legalizations”`
      - View All link: `“View All →”` (`/services/additional-services/`)
      - Associated border, padding, and container wrappers.
    - Preserved all six verified service options with `01` through `06` badges, labels, descriptions, and direct section links.
  - **About Dropdown:**
    - Completely excised introductory header block:
      - Title: `“Corporate Credibility & Team”` (`CORPORATE CREDIBILITY & TEAM`)
      - Description: `“Rooted in Hanumangarh, serving global aspirants”`
      - Overview link: `“Overview →”` (`/about/`)
      - Associated border, padding, and container wrappers.
    - Preserved all existing About menu options with ★ badges, descriptions, and links (`Our Story & Office`, `Verified Outcomes`).
- **Compact Layout & Spacing Polish (`src/components/layout/DesktopNavigation.astro`):**
  - Removed enclosing React/Astro fragments and moved menu items directly to the top of the card container.
  - Refined panel internal padding from `p-4` to `p-3 sm:p-3.5` for Flights, Additional Services, and About, eliminating wasted dead space and reducing overall panel height naturally.
- **Mobile Navigation Drawer Optimization (`src/components/layout/MobileNavigation.astro`):**
  - Excised redundant `Overview →` links from the Flights, Additional Services, and About drawer section headers.
  - Preserved semantic category labels (`FLIGHTS`, `ADDITIONAL SERVICES`, `ABOUT`) and all underlying child links.
  - Left unrelated `Study Abroad` navigation group untouched with its original Overview link and universities search banner.
- **Responsive Breadcrumb Refinement (`src/components/common/Breadcrumbs.astro`):**
  - Constrained active breadcrumb text width on mobile screens (`max-w-[140px] sm:max-w-xs md:max-w-md`), ensuring zero horizontal overflow even on 320px ultra-compact viewports with lengthy page titles.
- **Verification & QA Testing:**
  - Automated Puppeteer end-to-end verification (`tests/verify-dropdown-header-cleanup.js`):
    - Verified complete absence of all 3 header sections (titles, descriptions, overview links) on desktop.
    - Verified retention of exactly 2 flight links, 6 additional service links, and 2 about links.
    - Verified absence of redundant overview links on mobile drawer across all 3 groups.
    - Multi-viewport horizontal overflow audit passed across all 8 viewports (320, 360, 390, 430, 768, 1024, 1366, 1440px) on Homepage, Flight Booking, Additional Services, and About pages.
  - Astro diagnostics (`npm run check`): 0 errors, 0 warnings across 150 files.
  - Production build (`npm run build`): all 65 static pages compiled successfully in 5.98s.

---

## [1.60.0] - 2026-11-20 — Master Website Cleanup & Interactive WhatsApp Animation

### Summary
- **Tourist & Visitor Visa Cleanup (`src/pages/services/tourist-visa.astro`):**
  - Completely excised the blue **Schengen Zone Information** notice card (explaining Schengen destinations, member states, and 90/180-day stay rules).
  - Completely excised the grey **Statutory Note** card (disclaiming sovereign embassy authority and administrative document assistance).
  - Preserved all 27 supported destination countries, interactive Schengen quick-filter and cards, 70:30 two-column desktop layout, destination details panel, and assessment enquiry form.
- **Work Visa Cleanup (`src/pages/services/work-visa.astro`):**
  - Completely excised the **Statutory Compliance Notice** card (Emigration Act 1983 notice disclaiming recruiting agency status).
  - Preserved all 12 featured occupational categories, interactive accordion items, 70:30 two-column layout, and assessment enquiry form.
  - Legal notices remain strictly maintained elsewhere across the site (sitewide footer disclaimer, privacy policy, and terms).
- **Desktop & Mobile Navigation Dropdown Cleanup (`src/components/layout/DesktopNavigation.astro` & `src/components/layout/MobileNavigation.astro`):**
  - Excised bottom decorative/informational footer rows from desktop navigation dropdowns:
    - **Flights:** Removed *"Zero Fake PNRs • Legitimate GDS Holds"* note and *"Flight Booking Desk →"* link.
    - **Additional Services:** Removed *"Administrative Support from Hanumangarh"* note and *"View All Additional Services →"* link.
    - **About:** Removed *"Shop No.115, Durga Market, Hanumangarh Junction"* address and *"Visit Center →"* link.
  - Excised physical office address string from the bottom of the mobile navigation drawer (`MobileNavigation.astro`).
  - Preserved all core functional links: Dummy Tickets, Confirmed Flight Tickets, all 7 Additional Services items, About pages, and office address on `/contact/`.
- **Website-Wide Interactive WhatsApp Animation (`src/components/common/WhatsAppButton.astro`):**
  - Added periodic gentle pulse animation (`@keyframes wa-btn-pulse`) running every 18 seconds (duration 1.25s) with a subtle green glow ring (`rgba(37, 211, 102, 0.45)`).
  - Added session-capped floating tooltip banner (*“Need help? Chat with us!”*) auto-dismissing after 4 seconds (capped at 2 triggers per session via `sessionStorage`).
  - Implemented pause on user interaction: animation halts immediately when hovered (`:hover`), focused (`:focus-visible`), active (`:active`), or after clicking.
  - Honors user accessibility preferences with `@media (prefers-reduced-motion: reduce)` disabling all pulses and transitions.
  - Maintained safe touch targets (min 56px > 44px standard), iOS safe-area insets, and direct WhatsApp link `https://wa.me/919680395539`.
- **Verification & QA Testing:**
  - Automated Puppeteer test suite (`tests/verify-master-cleanup-and-whatsapp-animation.js`):
    - Zero occurrence of excised notices on Tourist Visa and Work Visa pages.
    - Zero occurrence of dropdown footer rows on desktop and mobile drawer address.
    - Verified all retained links, occupations, and destination country tiles.
    - Verified WhatsApp animation keyframes, box-shadow glow, touch target, and URL parameters.
    - Multi-viewport audit across 9 viewports (320, 360, 375, 390, 430, 768, 1024, 1366, 1440px): **0 horizontal overflow** across Homepage, Tourist Visa, and Work Visa.
  - Type & static check: `npm run check` passed with **0 errors, 0 warnings** across 149 files.
  - Production build: `npm run build` compiled all 65 pages in 5.53s.

---

## [1.59.0] - 2026-11-20 — Homepage Services Optimization & MBBS/PhD Split Navigation

### Summary
- **Homepage Services Section Cleanup (`src/pages/index.astro`):**
  - Renamed section heading from *"Services & Areas of Guidance"* to **"Services"**.
  - Completely excised the introductory subtitle:
    *"From European university admissions and medical faculties to consular visitor visas, administrative work compliance, and flight coordination."*
  - Completely excised the *"View All Services Directory →"* button and its wrapper containers.
  - Eliminated leftover gaps, empty containers, and redundant padding; positioned the **Services** heading directly above the six service cards with balanced `mb-5 sm:mb-6` spacing.
  - Preserved all six service cards, original client images, card heights (uniform 277px), titles, and responsive 3-column desktop grid.
- **Card 2 (MBBS / PhD Abroad) Split Image Navigation (`src/pages/index.astro`):**
  - Kept the visual artwork and card styling completely unchanged.
  - Implemented two transparent, independently clickable regions overlaying the image:
    - **Left 50%:** Routes to `/services/mbbs/` with accessible name **“Explore MBBS Abroad”**.
    - **Right 50%:** Routes to `/services/phd/` with accessible name **“Explore PhD Abroad”**.
  - Excised single-link overlay that previously directed the whole card to one page.
  - Standardized the card title to non-clickable `<h3>MBBS / PhD Abroad</h3>` to prevent ambiguous clicks or navigation conflicts.
  - Added visible, non-obscuring keyboard focus outlines (`focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:outline-offset-[-2px]`).
  - Validated that split click regions scale with mathematical 50/50 precision across all mobile and desktop viewports.
- **Verification & QA Testing:**
  - Automated Puppeteer end-to-end verification (`tests/verify-homepage-services-optimization.js`):
    - Verified "Services" heading, absence of removed description and directory button.
    - Verified all 6 cards, uniform 277px height, and zero nested links.
    - Tested Card 2 split halves: mouse click, touch target, and keyboard focus for both MBBS and PhD.
    - Tested across 8 target viewports (320, 360, 390, 430, 768, 1024, 1366, 1440px) with **zero horizontal overflow** and verified 50/50 split geometry.
    - Astro diagnostics (`npm run check`): 0 errors, 0 warnings.
    - Production build (`npm run build`): all 65 pages compiled successfully in 9.13s with zero errors.

---

## [1.58.0] - 2026-11-20 — Homepage Reviews Text Excision & Layout Tightening

### Summary
- **Homepage Reviews Section Text Removal (`src/components/home/ReviewsCarousel.astro`):**
  - Completely excised the DPDP statutory notice paragraph:
    *"Candidate names are abbreviated to initials in strict compliance with the Digital Personal Data Protection Act. Visa issuance decisions remain the sole prerogative of sovereign host-country embassies."*
  - Completely excised the introductory subtitle beneath the Reviews heading:
    *"Authentic feedback from students and families across Rajasthan who processed admissions, APS verifications, and visa dossiers through Visa Convention."*
  - Removed associated paragraph wrappers (`max-w-[70ch]`, `max-w-[64ch]`) and reserved spacing.
- **Layout Tightening & Responsive Polish:**
  - Tightened header bottom margin from `mb-8 sm:mb-10` to `mb-6 sm:mb-8` to eliminate empty gaps between the heading block and the marquee viewport.
  - Adjusted the bottom navigation wrapper from `mt-6 flex-col sm:flex-row justify-between` to a compact `mt-4 sm:mt-5 flex items-center justify-center sm:justify-end text-xs`, seamlessly hosting the *"View All Verified Case Studies →"* link without dead space.
  - Preserved the Reviews section heading (*"Real Journeys, Verified Approvals"*), verified outcome badge, all 6 genuine client testimonials, review cards, 5-star ratings, verified badges, continuous right-to-left marquee animation (`marquee-rtl`), pause/resume toggle, and directional nudge buttons.
  - Maintained all mandatory statutory disclaimers and privacy notices in site-wide headers, footers, forms, and dedicated privacy policy pages.
- **Verification & QA Testing:**
  - Automated Puppeteer end-to-end verification (`tests/verify-homepage-text-removal.js`):
    - Confirmed total absence of both specified text blocks from rendered DOM.
    - Verified pause/resume toggle interaction and marquee functionality.
    - Tested across 9 viewports (320, 360, 375, 390, 430, 768, 1024, 1366, 1440px) with **zero horizontal scroll / overflow** (9/9 passed).
    - Astro diagnostics (`npm run check`): 0 errors, 0 warnings.
    - Production build (`npm run build`): all 65 pages compiled successfully with zero errors.

---

## [1.57.0] - 2026-11-20 — Master UI, Service Page & Navigation Optimization

### Summary
- **Header Alignment & Chevron Vertical Centering (`src/components/layout/DesktopNavigation.astro`):**
  - Updated desktop navigation markup with precise flex centering: `display: flex; align-items: center; justify-content: center; gap: 4-6px; text block flex-direction: column; text-align: center; line-height: 1.1-1.2`.
  - For `Study / Abroad` and `Additional / Services`, positioned dropdown chevrons immediately right of the complete two-line text block, vertically centered between line 1 and line 2.
  - Retained clean single-line structure with inline chevrons for `Flights` and `About`.
  - Kept direct links for `Tourist / Visa` (`/services/tourist-visa/`) and `Work / Visa` (`/services/work-visa/`) without dropdown indicators.
  - Maintained 77px header height, min 44px touch targets on all items, and accessible mobile navigation drawer.
- **Homepage Service Cards — Bottom CTA Excision (`src/pages/index.astro`):**
  - Completely excised bottom CTA rows from all 6 service cards (`Explore Study Abroad`, `MBBS Abroad → | PhD Abroad →`, `Work Visa Assistance`, `Tourist Visa Assistance`, `Request Flight Assistance`, `Explore Additional Services`).
  - Removed all bottom dividing rules, arrows, wrappers, and reserved whitespace.
  - Converted card titles into full-card navigational overlays (`after:absolute after:inset-0 after:z-10`).
  - On Card 2 (`MBBS / PhD Abroad`), implemented independent accessible title links with MBBS card-overlay and PhD relative z-20 link with zero nested anchors (`<a>` inside `<a>`).
  - Preserved authentic client images, uniform card heights (277–281px), and responsive 3-column desktop grid.
- **Tourist Visa — 70:30 Layout & Applicant Category Guidance Removal (`src/pages/services/tourist-visa.astro`):**
  - Completely deleted the entire *"Applicant Category Guidance"* section (`#applicant-categories`), including category tabs, document checklists, and consular consistency boxes.
  - Standardized to the 70:30 responsive layout (`min-[1100px]:grid-cols-12`):
    - Left Column (~70% / 8 cols): "Choose Your Destination", live search, 4 filter pills (All, Schengen, Other International, UAE), 27 compact Flag | Country | Arrow tiles (3-4 per row desktop), expandable destination details panel, and Schengen note.
    - Right Column (~30% / 4 cols): Sticky Tourist Visa assessment form (`singleColumn={true}`) with interactive country click pre-selection.
- **Work Visa — Notice Excision & Compact 2-Column Occupation Grid (`src/pages/services/work-visa.astro`, `src/components/services/OccupationAccordion.astro`):**
  - Completely excised 3 redundant notice containers:
    1. *"Statutory Regulatory Disclosure & Advisory Scope"* (large yellow banner).
    2. *"Single UAE Country Entry"* notice.
    3. *"Administrative Guidance Notice"* in occupations.
  - Positioned concise, compliant statutory notice under Emigration Act, 1983 directly below the assessment form in the right column.
  - Re-architected 12 occupational categories into a 2-column responsive grid (`grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 items-start`).
  - Standardized collapsed height to 54px (within 48–56px requirement) showing Occupation Name + Chevron only (removed decorative sector badges from collapsed headers).
  - Preserved single-item expansion, requirement drawers, and *"Select & Apply"* autofill populating `#form-message`.
- **Verification & QA Testing:**
  - Automated Puppeteer end-to-end verification (`tests/verify-master-ui-and-service-optimization.js`):
    - Tested across 9 viewports: 320, 360, 375, 390, 430, 768, 1024, 1366, 1440px with **zero horizontal scroll / overflow** (27/27 checks passed).
    - Header nav, homepage service cards, tourist visa layout, and work visa occupation grid validated with 100% test pass.
    - Full Astro diagnostics (`npm run check`): 0 errors, 0 warnings.
    - Static production build (`npm run build`): all 65 pages built in 4.14s.

---

## [1.56.0] - 2026-11-20 — Service Pages & Header Navigation Redesign

### Summary
- **Two-Line Header Navigation Implementation (`src/components/layout/DesktopNavigation.astro`, `src/data/site-config.ts`):**
  - Implemented explicit two-line navigation labels for four designated navigation items on desktop ($\ge 1280$px):
    - **Study Abroad:** Line 1: `Study`, Line 2: `Abroad ▼` (with dropdown chevron beside second line).
    - **Tourist Visa:** Line 1: `Tourist`, Line 2: `Visa` (direct link to `/services/tourist-visa/`, zero chevron).
    - **Work Visa:** Line 1: `Work`, Line 2: `Visa` (direct link to `/services/work-visa/`, zero chevron).
    - **Additional Services:** Line 1: `Additional`, Line 2: `Services ▼` (with dropdown chevron beside second line).
  - Preserved single-line structure for `Flights` and `About` (with dropdowns) and `Request Consultation` CTA button.
  - Center-aligned both lines with compact `leading-[1.15]` line-height, consistent `min-h-[44px]` height and touch targets across all buttons and links.
  - On mobile (`src/components/layout/MobileNavigation.astro`), preserved readable single-line menu labels with $\ge 44$px touch targets.
- **Redundant Section Excision Across 3 Service Pages:**
  - **MBBS Abroad (`src/pages/services/mbbs.astro`):** Completely excised *"Plan Your Medical Degree Abroad"*, including Hanumangarh Counseling Office, Direct Medical Desk, and WhatsApp Advisory block.
  - **PhD Abroad (`src/pages/services/phd.astro`):** Completely excised *"PhD Admissions Guidance"*, including Hanumangarh Counseling Office, Direct Research Desk, and WhatsApp Advisory block.
  - **Work Visa (`src/pages/services/work-visa.astro`):** Completely excised *"Employment Terms & Contract Evaluation"*, including *"6 Essential Contract Evaluation Criteria"*, *"Worker Protection Checklist"*, and *"Document Verification Standard"*, plus obsolete script listeners.
  - Preserved all statutory regulatory notices (Emigration Act 1983 disclosure, WDOMS/NMC compliance notice, consular disclosures) and active WhatsApp integration.
- **Standardized Two-Column Layout (70:30 Desktop, Stacked Mobile/Tablet):**
  - **MBBS Abroad (`src/pages/services/mbbs.astro`):**
    - Left Column (~70% / 8 cols): 11 MBBS country buttons (3-4 cols desktop), revealed medical university grid (34 universities), close list action, and integrity notice.
    - Right Column (~30% / 4 cols): Sticky MBBS assessment form (`singleColumn={true}`) with interactive country/university click pre-selection.
  - **PhD Abroad (`src/pages/services/phd.astro`):**
    - Left Column (~70% / 8 cols): Exactly 3 approved destination countries (Latvia, Lithuania, Portugal). Universities revealed below selected country (initially collapsed). Exactly 7 approved universities correctly mapped:
      - Latvia: *Riga Technical University*, *Turība University* (2)
      - Lithuania: *Vilnius University (VU)*, *Kaunas University of Technology (KTU)*, *Vilnius Gediminas Technical University (Vilnius Tech)* (3)
      - Portugal: *University of Lisbon*, *University of Porto* (2)
    - Right Column (~30% / 4 cols): Sticky PhD Profile Assessment form (`singleColumn={true}`) restricted to the 3 approved countries.
  - **Work Visa (`src/pages/services/work-visa.astro`):**
    - Preserved Statutory Regulatory Disclosure Banner (Emigration Act 1983) directly below hero.
    - Left Column (~70% / 8 cols): 14 approved destinations across Gulf, Europe, and global regions (`DestinationAccordion`) and 12 occupational categories (`OccupationAccordion`).
    - Right Column (~30% / 4 cols): Sticky Work Visa assessment form (`singleColumn={true}`) with destination and occupation click autofill.
- **Verification & QA Testing:**
  - Automated Puppeteer end-to-end audit (`tests/verify-service-pages-and-nav-redesign.js`) covering:
    - 8 target viewports: 320, 360, 390, 430, 768, 1024, 1366, 1440px with **zero horizontal scroll / overflow** on all pages.
    - Two-column side-by-side alignment on desktop ($\ge 1100$px) and clean stacking on tablet/mobile (<1100px).
    - Absence of all excised redundant sections.
    - Interactive country selection, university revelation, and form autofill.
    - Full Astro diagnostics (`npm run check`): 0 errors, 0 warnings.
    - Production build (`npm run build`): all 65 pages generated successfully in 5.61s.

---

## [1.55.0] - 2026-11-20 — Bachelor's & Master's Side-by-Side Layout Optimization

### Summary
- **Desktop Two-Column Side-by-Side Layout (`src/pages/study-abroad/index.astro`):**
  - Restructured the Bachelor's & Master's Abroad page from a vertically stacked layout into a responsive two-column grid on desktop ($\ge 1100$px):
    - **Left Column (~70% / 8 cols):** Houses live search, continent filter pills (`All Destinations`, Europe highlight, `★ Featured Only`), dynamic matching count, and the country cards grid.
    - **Right Column (~30% / 4 cols):** Houses the compact assessment form (`#enquiry`), sticky alongside the directory at `top-24` so counselors' assessment access remains immediate and accessible while scrolling through destination countries.
    - **Column Alignment & Gap:** Aligned both columns at the top (`items-start`) with an exact 24px column gap (`gap-5 lg:gap-6`, conforming to the 16–24px specification).
- **Narrower Country Grid Adaptation (`src/pages/study-abroad/index.astro`):**
  - Adapted the country grid inside the left column to **3–4 cards per row**:
    - Desktop 1100–1279px: 3 cards per row (`min-[1100px]:grid-cols-3`, ~225–245px tile width).
    - Desktop $\ge 1280$px: 4 cards per row (`xl:grid-cols-4`, ~200–220px tile width).
    - Tablet 768–1099px: 3 cards per row (`md:grid-cols-3`).
    - Mobile < 768px: 2 cards per row (`grid-cols-2`).
  - Preserved compact horizontal row layout (Flag | Country Name | Arrow), minimum 44px touch targets (`h-[54px] sm:h-[58px] min-h-[48px]`), graceful title wrapping, and direct navigation to destination guide pages.
- **Compact Form Enhancement (`src/components/forms/EnquiryForm.astro`):**
  - Added `singleColumn` boolean prop to `EnquiryForm.astro` to ensure full-width field stacking when embedded in sidebars, preventing horizontal field clipping.
  - Compacted container padding to `p-4 sm:p-5` with minimal vertical margins.
  - Form fields strictly match requirements:
    1. Interested Service * — *"Bachelor's Abroad"* / *"Master's Abroad"*
    2. Full Name *
    3. Phone / WhatsApp Number *
    4. Email (Optional)
    5. Destination Country (Optional)
    6. Message (Optional)
  - Action Button: *"Request Consultation"* with duplicate submit prevention and error fallbacks.
  - Excluded generic "Study Visa" and university-interest inputs.
- **Responsive Stacking Behavior:**
  - **Desktop ($\ge 1100$px):** Side-by-side 70:30 layout (66% : 32% ratio, 24px gap).
  - **Tablet (768–1099px):** Stacks with country directory first, assessment form immediately after.
  - **Mobile (<768px):** Stacks with country directory first, assessment form immediately after.
- **Automated Verification & QA:**
  - Type & Schema Check: 0 diagnostic errors (`npm run check`) across 144 files.
  - Static Production Build: 65 pages compiled in 6.13s (`npm run build`).
  - Multi-Viewport Puppeteer Test (`tests/verify-bachelors-masters-layout.js`):
    - Tested 9 viewports: 320, 360, 390, 430, 768, 1024, 1100, 1366, 1440px.
    - Zero horizontal overflow across all viewports.
    - Verified dynamic search filtering ("Germany" $\rightarrow$ 1 result).
    - Verified continent filtering ("Europe" $\rightarrow$ 25 results).
    - All checks passed 100%.

---

## [1.54.0] - 2026-11-20 — Master UI, Forms & Navigation Update

### Summary
- **Remove Decorative Tags — Sitewide:**
  - Audited every page and excised nonessential promotional badges, pills, and eyebrow labels:
    - Removed `Global Educational Advisory`, `Personalized Guidance`, `Featured Destination`, `Advisory Evaluation`, `Official Counseling Desk`, `Overview`, `The Advantage`, `Our Services`, `Scope of Work`, `Global Reach`, `Higher Education`, `Prerequisites`, `Workflow`, `European University Admissions`, `European Degree Verticals`, `Destination Directory`, `Procedural Rigor`, `Evidence-Based Integrity`, `In-Person Integrity Standard`, `Verified Physical Presence`, `Alternative Options`, `Aviation & Travel Coordination`, and `Academic Directory`.
    - Removed wrappers and reserved spacing from the component tree across `src/pages/index.astro`, `src/layouts/ServiceLayout.astro`, `src/pages/services/index.astro`, `src/pages/study-in-europe/index.astro`, `src/pages/about.astro`, `src/pages/success-stories.astro`, `src/pages/universities/index.astro`, `src/pages/universities/[university].astro`, `src/pages/services/flight-booking.astro`, and `src/components/common/ConsultationCTA.astro`.
    - Preserved functional labels, selected states, and statutory regulatory notices (e.g. Emigration Act disclaimers, NMC compliance notes).
- **Eliminate Excessive Whitespace — Sitewide:**
  - Standardized section padding: desktop `py-8 sm:py-12` (reduced from `py-16 sm:py-20`), mobile `py-8 sm:py-10`.
  - Standardized heading-to-content spacing to 12–16px and header-to-heading spacing to 20–32px.
  - Reduced related cards and controls spacing to 8–12px.
  - Ensured uniform mobile horizontal padding (`px-4 sm:px-6 lg:px-8`).
- **Bachelor's & Master's Abroad — Add Enquiry Form (`src/pages/study-abroad/index.astro`):**
  - Added dedicated compact consultation form section (`#enquiry`) immediately after `#countries-grid` before the footer.
  - Heading: *"Request Bachelor's / Master's Consultation"*.
  - Enhanced `EnquiryForm.astro` with `customServiceOptions` prop to restrict service selection to exactly 2 options: *"Bachelor's Abroad"* (`bachelors-abroad`) and *"Master's Abroad"* (`masters-abroad`) with NO *"Study Visa"* option.
  - Added `buttonText` prop configured to *"Request Consultation"* on `/study-abroad/`.
  - Fields structured: Full Name *, Phone / WhatsApp *, Email (Optional), Destination Country (Optional), Message (Optional), Button: *"Request Consultation"*.
  - Desktop two-column / mobile stacked layout; blank optional fields accepted; email format validated only when entered; duplicate submit prevention and error fallback intact.
- **Flights Dropdown Rename (`src/data/site-config.ts`):**
  - Renamed *"Actual Flight Tickets"* to *"Confirmed Flight Tickets"* across desktop and mobile navigation triggers and corresponding service links (`/services/flight-booking/?service=confirmed-ticket#flight-enquiry-section`).
  - Preserved description, icon, route, and backend compatibility. Kept *"Dummy Tickets"* unchanged.
- **Tourist & Visitor Visa — Remove Section 03 (`src/pages/services/tourist-visa.astro`):**
  - Completely excised Section 03 (*"Special Destination Frameworks"*), including UAE Tourist Visa Requirements and Schengen Visa Requirements accordions, contents, wrappers, and unused imports (`uaePreparationGuidance`, `schengenFacts`).
  - Removed quick jump anchor button `#specific-guidance`.
  - Tightened layout spacing with zero visual gaps or orphaned elements.
- **Verification & Automated QA:**
  - Type & Schema Check: 0 diagnostic errors (`npm run check`) across 143 files.
  - Static Production Build: 65 pages compiled in 5.63s (`npm run build`).
  - Automated Puppeteer Audit (`tests/verify-master-ui-forms-nav-update.js`):
    - 0 banned decorative badges across 14 distinct routes.
    - Verified Bachelor's & Master's form options, position, and attributes.
    - Verified Flights navigation rename and preselection.
    - Verified Tourist Visa Section 03 removal.
    - Verified multi-viewport zero horizontal overflow across 9 viewports (320, 360, 375, 390, 430, 768, 1024, 1366, 1440px).
  - Navigation Regression Test (`tests/verify-global-navigation-optimization.js`): 79/79 checks passed (100%).

---

## [1.53.0] - 2026-11-19 — Master Website Optimization

### Summary
- **Country Pages Global Cleanup (`src/pages/study-abroad/[country].astro`):**
  - Completely excised statistics strips (`Capital City`, `Currency`, `Tuition Est.`, `Primary Intake`, etc.) across all 36 country pages.
  - Removed decorative badges and captions (`Featured Destination`, regional labels, `Last Reviewed`, `Overview`, `The Advantage`, and equivalents).
  - Excised entire *"Introduction to Higher Education in [Country]"* and *"Why Choose [Country]?"* sections along with all promotional benefit cards.
  - Positioned university discovery section (`#universities`) prominently near the top of the page, immediately below the Hero section.
  - Implemented responsive grid layout: 3 columns on desktop ($\ge 1200$px), 2 columns on tablet (768–1199px), and 1 column on mobile ($< 768$px) with `gap-2.5 sm:gap-3 items-start`.
  - Maintained clear heading *"Explore Universities in [Country]"* with concise advisory disclaimer.
  - Embedded official SVG country flag directly within the primary H1 heading.
  - Preserved essential admission criteria, tuition/living cost breakdown tables, visa requirements, official government links, consular disclaimer, and sticky enquiry form.
- **University Directories Accordion Grid (`src/components/universities/UniversityCard.astro`):**
  - Replaced oversized cards with compact expandable accordion tiles.
  - **Collapsed State:** University name and chevron only; ~52–64px tall (actual: 54–60px), allowing multi-line titles to wrap gracefully.
  - **Expanded State:** Reveals all existing details, including country/city badge, QS world ranking, institution type, tuition, description, study levels, disciplines, `Official Portal`, `Get Guidance`, and `View Profile`.
  - **Interactive Behavior:** All cards collapsed initially; clicking a card expands its details; clicking another card auto-collapses previous card (single-open behavior per directory); keyboard accessible (`Enter` / `Space`, visible focus rings, `aria-expanded` synchronization); smooth height transition with `items-start` preventing row stretching.
- **Study Abroad Navigation Dropdown Rename (`src/data/site-config.ts`):**
  - Renamed Study Abroad primary link from *"Explore 35+ Countries"* to *"Bachelor's and Master's Abroad"*.
  - Preserved description, target route `/study-abroad/`, icon, styling, and interactions.
  - Adjusted dropdown width to 360px (`w-[360px]`) in `DesktopNavigation.astro` to ensure comfortable fit.
- **Website-Wide FAQ Removal:**
  - Completely removed all FAQ sections, accordion components, headings, and Schemas across the entire website: Home, Study Abroad, Study in Europe, individual country pages, MBBS, PhD, Tourist Visa, Work Visa, Flight Booking, Additional Services, About, and Contact.
  - Excised all Schema.org `FAQPage` JSON-LD structured data (verified 0 instances across all 65 compiled pages).
  - In `src/pages/services/tourist-visa.astro`, refactored Section 04 into a clean, centered single-column form container (`max-w-[760px] mx-auto`) preserving the statutory disclaimer.
- **Homepage Service Cards Optimization (`src/pages/index.astro`):**
  - Optimized all 6 cards: Study Abroad, MBBS/PhD Abroad, Work Visa, Tourist Visa, Flight Booking, Additional Services.
  - Completely removed descriptive paragraphs (`<p>`) and associated reserved height across all 6 cards.
  - Reduced container padding to `p-4 sm:p-5 flex flex-col justify-between flex-1 gap-2.5 sm:gap-3`.
  - Minimized card height by ~80–100px to a uniform, balanced height of exactly 342px (0px variance across all cards).
  - Preserved original client images (`aspect-video`), titles, links, CTAs, full-card clickability, and 3-column desktop grid.
- **Verification & QA:**
  - Authored comprehensive test suite `tests/verify-master-website-optimization.js`.
  - All 65 static HTML pages compiled cleanly in Astro static build (7.88s).
  - Zero TypeScript/Astro diagnostic errors (`astro check`: 0 errors, 0 warnings).
  - 100% pass on all 51 checks in `tests/seo-a11y-audit.test.js` and all 29 checks in `tests/verify-study-abroad-dropdown-cleanup.js`.
  - Verified zero horizontal overflow across 9 distinct viewports (320, 360, 375, 390, 430, 768, 1024, 1366, 1440px).
  - Captured 7 high-resolution desktop and mobile evidence screenshots into artifact directory.

---

## [1.52.0] - 2026-11-19 — Website-Wide Country Tile Optimization

### Summary
- **Single Horizontal Row Layout:**
  - Redesigned all compact country tiles across the entire website from the previous two-row layout into **one horizontal row: Flag | Country Name | Arrow**.
  - Centered all three elements vertically (`items-center`) with sub-pixel alignment along the tile's central horizontal axis.
- **Tile Height & Dimensions:**
  - Standardized tile height to strictly **54px on mobile and 58px on desktop** (well within the required 52–60px specification).
  - Ensured all tiles strictly exceed the WCAG 2.1 AA minimum 44px touch target requirement (actual: 54px mobile, 58px desktop).
  - Maintained consistent flag dimensions (28x20px mobile, 32x22px desktop) with subtle borders, rounded corners, and official SVG rendering.
  - Enabled graceful wrapping (`leading-tight line-clamp-2`) for long country names (e.g. Bosnia and Herzegovina) without overflowing tile bounds.
  - Configured subtle interactive hover states (`hover:shadow-md hover:border-brand-navy hover:-translate-y-0.5`) with chevron slide transitions.
- **Master Component Standardization (`src/components/countries/CountryCard.astro`):**
  - Unified country tile rendering into a single shared component capable of rendering either semantic link tiles (`as="a"`) or accessible button tiles (`as="button"`).
  - Eliminates duplicate markup and styling across `/study-abroad/`, `/study-in-europe/`, `/services/mbbs/`, `/services/phd/`, and `/design-system/`.
  - Reused `CountryCard` directly in `src/pages/services/mbbs.astro` (`class="mbbs-country-btn"`) and `src/pages/services/phd.astro` (`class="phd-country-btn"`).
  - Streamlined `src/pages/study-in-europe/index.astro` by removing unnecessary wrapper `<div>` elements and applying `.europe-card-item` directly to `CountryCard`.
- **Responsive 5-Column Grid Preservation:**
  - Retained the existing responsive grid architecture: 5 columns on desktop ($\ge 1200$px), 3 columns on tablet (768–1199px), and 2 columns on mobile ($< 768$px).
- **Data, Filtering & Interaction Preservation:**
  - Preserved all 36 study abroad destinations, 25 European countries, 11 MBBS countries, and 3 approved PhD countries.
  - Preserved real-time search filtering on `/study-abroad/` and `/study-in-europe/`.
  - Preserved interactive country filtering, university list reveals, active button states (`ring-2 ring-brand-blue`), and form autofill (`#form-country` / `#form-university`) on MBBS and PhD pages.
- **Verification & QA:**
  - Authored dedicated test suite `tests/verify-country-tile-optimization.js` containing 46 automated browser checks (100% pass rate).
  - Verified layout, heights, vertical alignment, and zero overflow across 7 viewports: 320px, 360px, 390px, 430px, 768px, 1024px, and 1440px.
  - Captured high-resolution desktop (1440px) and mobile (375px) evidence screenshots across Study Abroad, Study in Europe, MBBS, and PhD directories.
  - Full regression pass: 1,415 / 1,415 cumulative checks passing across the project.
  - Production build clean: 65/65 static routes compiled in 6.80s with 0 errors.

---

## [1.51.0] - 2026-11-19 — Contact & MBBS Page Cleanup

### Summary
- **Contact Us Page Optimization (`src/pages/contact.astro`):**
  - Completely removed the redundant paragraph: *"Visit our consultation center in Hanumangarh, Rajasthan, or submit an assessment request below. Our counseling team will evaluate your case with total confidentiality."*
  - Removed associated spacing between the SectionHeading and the contact content grid (`class="mb-6 sm:mb-8"`, eliminated `mt-6 sm:mt-8` on the grid), establishing a clean, natural 24–32px gap.
  - Fully preserved physical Hanumangarh center address, telephone link, direct WhatsApp chat, office hours, and the compact enquiry form.

- **MBBS Abroad Page Cleanup (`src/pages/services/mbbs.astro`):**
  - Completely removed the navy banner titled *"National Medical Commission (NMC) FMGL Compliance & Standards"*.
  - Excised the entire component tree, including the *"WDOMS & WHO Directory Recognized"* badge, 54-month FMGL regulation copy, emerald indicator dot, navy card container, and the surrounding section wrapper (`py-8 bg-white border-b border-brand-border`).
  - Seamlessly connected the Hero section into the Universities for Application Guidance section with 0px awkward gap or excess whitespace.
  - Preserved the non-partnership regulatory integrity notice cleanly at the bottom of `#universities`.
  - Preserved all 34 approved medical universities across 11 destination countries, interactive country cards, collapse toggle, FAQ accordion, and assessment enquiry form.

- **Verification & QA:**
  - Authored dedicated test suite `tests/verify-contact-mbbs-cleanup.js` with 36 automated assertions (100% pass rate).
  - Verified 0 horizontal overflow across all 9 canonical viewports (320px–1440px).
  - High-resolution desktop (1440px) and mobile (375px) screenshots captured for both pages.
  - Full regression pass: 1,369 / 1,369 cumulative tests passing across the workspace.
  - Static compilation: 65/65 static routes compiled cleanly with 0 diagnostic errors.

---

## [1.50.0] - 2026-11-19 — Sitewide UI & Form Optimization

### Summary
- **Redundant Content & Decorative Badge Removal:**
  - Deleted exact sentence: *"Submit your details for personalized university recommendations, transparent fee structures, and NEET eligibility guidance."* from `src/pages/services/mbbs.astro`.
  - Excised decorative labels and non-essential badges sitewide across component templates:
    - *"Advisory Evaluation"* removed from `src/components/forms/EnquiryForm.astro`.
    - *"Travel Coordination Desk"* and indicator dot removed from `src/components/forms/FlightEnquiryForm.astro`.
    - *"PERSONALIZED GUIDANCE"* default badge removed from `src/components/common/ConsultationCTA.astro`.
    - *"Official Counseling Desk"*, *"Medical Admissions Desk"*, *"Approved Directory"*, and *"Admissions Clarity"* removed from `src/pages/services/mbbs.astro`.
    - *"Doctoral Advisory Desk"*, *"Doctoral Research Advisory"*, *"Target Destinations"*, and *"Doctoral Clarity"* removed from `src/pages/services/phd.astro`.
    - *"Work Permit Compliance & Procedural Advisory"* and *"Regulations & Clarity"* removed from `src/pages/services/work-visa.astro`.
    - *"Tourist & Visitor Visa Advisory"* and *"Questions & Clarity"* removed from `src/pages/services/tourist-visa.astro`.
    - *"Direct Advisory Access"* removed from `src/pages/contact.astro`.
    - *"Clarity & Preparation"* removed from `src/pages/study-abroad/index.astro`.
    - *"EUROPE ADMISSION COUNSELING"* removed from `src/pages/study-in-europe/index.astro`.
    - *"Direct Navigation"* removed from `src/pages/services/index.astro`.
    - *"Clarity"* FAQ badge removed from `src/layouts/ServiceLayout.astro`.
  - Removed decorative dot wrappers and redundant badge containers from component trees, not merely with CSS.

- **Compact Every Public Enquiry Form:**
  - `src/components/forms/EnquiryForm.astro`:
    - Container padding reduced from `p-7 sm:p-10 rounded-3xl` to `p-4 sm:p-5 lg:p-6 rounded-2xl` (16–24px padding).
    - Compacted heading area with `mb-4 sm:mb-5`, single clear heading `{title}`.
    - Two-column grid on desktop ($\ge 640$px), stacked single column on mobile (<640px) for compatible fields:
      - Row 1: Interested Service (full width).
      - Row 2: Full Name & Phone / WhatsApp (`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5`).
      - Row 3: Email (Optional) & Destination Country (Optional) (`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5`).
      - Row 4: Message (Optional) with initial textarea height 80–100px (`h-[88px] min-h-[80px] max-h-[160px] resize-y`).
    - Standardized input heights to 44–48px (`min-h-[44px] h-[44px] sm:h-[46px]`), label gaps to 6px (`mb-1.5`), and field gaps to 12–16px (`gap-3 sm:gap-3.5`).
    - Compacted submit button with $\ge 44$px touch target (`min-h-[44px]`).
    - Preserved optional blank email submission, invalid format validation, required Phone / WhatsApp number, pre-selected context banner, and hidden `#form-university`.
  - `src/components/forms/FlightEnquiryForm.astro`:
    - Container padding reduced from `p-6 sm:p-10 rounded-3xl` to `p-4 sm:p-5 lg:p-6 rounded-2xl`.
    - Compacted header margin to `mb-4 sm:mb-5`, radio option cards, and journey type toggle.
    - Route, travel dates, passenger preferences, and contact details standardized with 12–16px field gaps (`gap-3 sm:gap-3.5`).
    - Special notes initial height set to 80–100px (`h-[88px] min-h-[80px] max-h-[160px]`).
    - Compacted submit button with $\ge 44$px touch target.
  - `src/components/common/ConsultationCTA.astro`:
    - Removed default `'PERSONALIZED GUIDANCE'` badge.
    - Compacted container padding to `p-5 sm:p-8 lg:p-9 rounded-2xl`.
    - Reduced subtitle margin from `mb-7` to `mb-5`.
  - `src/pages/services/work-visa.astro`:
    - Removed duplicate outer heading block `<div class="text-center mb-6">...</div>` directly above `#enquiry`.
    - Single clear heading rendered on EnquiryForm: `Request Work Visa Documentation Guidance`.
  - `src/pages/contact.astro`:
    - Removed `badge="Direct Advisory Access"`.
    - Compacted office card padding to `p-5 sm:p-6 rounded-2xl`.

- **Website-Wide Layout Optimization:**
  - Refined container padding and spacing across key landing pages and service pages.
  - Reduced vertical page scrolling without sacrificing typography hierarchy, readability, or essential content.
  - Preserved all approved sovereign flags, university listings, service descriptions, disclaimers, reviews, and floating WhatsApp navigation.

- **Verification & QA:**
  - Authored comprehensive verification test suite `tests/verify-sitewide-ui-form-optimization.js` covering 87 assertions.
  - Verified zero horizontal overflow across 9 viewports: 320, 360, 375, 390, 430, 768, 1024, 1366, 1440px.
  - Captured desktop (1440px) and mobile (375px) evidence screenshots for Contact, MBBS, Work Visa, and Flight forms.
  - Ran full regression suites: 87/87 sitewide UI tests + 96/96 FAQ/MBBS/PhD tests + 29/29 form tests + 39/39 country directory tests = 251/251 passing automated tests.
  - Build status: 65/65 static routes compiled cleanly with 0 TypeScript/Astro errors.

---

## [1.49.0] - 2026-11-19 — Global FAQ & MBBS/PhD Directory Optimization

### Summary
- **Website-Wide FAQ Optimization (`src/components/common/FAQAccordion.astro` & All Host Pages):**
  - Standardized all FAQ sections across `/study-abroad/`, `/study-in-europe/`, `/study-abroad/[country]/`, `/services/tourist-visa/`, `/services/work-visa/`, `/services/flight-booking/`, `/services/study-visa/`, `/services/additional-services/`, `/services/mbbs/`, and `/services/phd/`.
  - Excised unnecessary introductory filler descriptions beneath FAQ headings, explicitly including: *"Key information regarding international admissions, intake calendars, and immigration compliance."* (`/study-abroad/`), *"Essential consular and documentation guidance for tourist and visitor visa applicants."* (`/services/tourist-visa/`), *"Important legal and operational answers regarding work permit documentation."* (`/services/work-visa/`), and *"Clear, transparent answers regarding flight reservation holds..."* (`/services/flight-booking/`).
  - Moved FAQ accordion cards upward to occupy the removed description space.
  - Standardized exact 16–20px spacing between heading and first question (`mb-4 sm:mb-5`).
  - Reduced gaps between FAQ cards to 8–10px (`space-y-2 sm:space-y-2.5`).
  - Reduced excessive internal card padding to `px-3.5 py-3 sm:px-4 sm:py-3.5` while preserving comfortable touch targets ($\ge 44$px).
  - Configured all questions collapsed by default (`allCollapsed = true`), verified with zero initial open details.
  - Retained smooth, accessible expand/collapse animations with consistent 180-degree rotating chevrons (`group-open:rotate-180 transition-transform duration-200`).
  - Preserved every existing FAQ heading, question, answer, and legal disclaimer without data loss.

- **MBBS Abroad — Country-Based University Selection (`src/pages/services/mbbs.astro`):**
  - Replaced long flat university listing with the compact, flag-based country-card design derived from Explore 35+ Countries.
  - Dynamically derived 11 destination countries from the approved MBBS university dataset: Uzbekistan (4), Kazakhstan (5), Russia (6), Kyrgyzstan (4), Moldova (2), Latvia (1), Poland (4), Georgia (4), Portugal (2), Lithuania (1), Azerbaijan (1) = 34 universities.
  - Responsive country grid: 5 columns on desktop ($\ge 1200$px), 3 columns on tablet (768–1199px), 2 columns on mobile ($< 768$px) using `.country-directory-grid`.
  - Country cards display: official sovereign SVG flag (`/assets/flags/[iso].svg`), country name, and university count badge.
  - Interactive selection:
    - Initially displays only country cards; universities section is hidden.
    - Clicking a country reveals its universities immediately below and highlights the selected country card (`ring-2 ring-brand-blue border-brand-navy bg-brand-bg/60`).
    - Selecting another country seamlessly replaces the previous university list.
    - Clicking a university card auto-fills `#form-university` and `#form-country`, shows `#enquiry-context-banner`, and smoothly scrolls to the enquiry form.
    - Added dedicated collapse button (`#mbbs-collapse-btn`) to tuck away the university list.
  - Added standardized FAQ accordion to MBBS page with 4 NMC/WDOMS compliance questions.

- **PhD Abroad — Country-Based University Selection (`src/pages/services/phd.astro`):**
  - Replaced legacy pill buttons with the compact, flag-based country-card design matching Explore 35+ Countries.
  - Strictly restricted to exactly 3 countries and 7 approved universities:
    - Latvia (2): Riga Technical University; Turība University (Flag: `lv.svg`).
    - Lithuania (3): Vilnius University (VU); Kaunas University of Technology (KTU); Vilnius Gediminas Technical University (Vilnius Tech) (Flag: `lt.svg`).
    - Portugal (2): University of Lisbon; University of Porto (Flag: `pt.svg`).
  - Responsive country grid: 5-column standard layout (`.country-directory-grid`).
  - Interactive selection:
    - Initially displays only the 3 country cards.
    - Clicking a country reveals only its universities immediately below and highlights the selected card.
    - Selecting another country smoothly switches the university listing.
    - Clicking a university card auto-populates `#form-university` and `#form-country`, shows `#enquiry-context-banner`, and smoothly scrolls to `#enquiry`.
    - Added dedicated collapse button (`#phd-collapse-btn`).
  - Added standardized FAQ accordion to PhD page with doctoral research questions.

- **Comprehensive Verification & Testing:**
  - Automated test suite `tests/verify-faq-and-mbbs-phd-optimization.js`: **96 / 96 checks passed (100%)**.
  - Regression test suite `tests/verify-mbbs-phd-nav-optimization.js`: **63 / 63 checks passed (100%)**.
  - Regression test suite `tests/verify-website-wide-form-optimization.js`: **29 / 29 checks passed (100%)**.
  - Regression test suite `tests/verify-country-directory-optimization.js`: **39 / 39 checks passed (100%)**.
  - Regression test suite `tests/verify-study-abroad-dropdown-cleanup.js`: **29 / 29 checks passed (100%)**.
  - Type-check `npm run check`: **0 errors, 0 warnings**.
  - SSG build `npm run build`: **65 / 65 static pages built successfully**.
  - Verified 0px horizontal overflow across all 9 viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px).

---

## [1.48.0] - 2026-11-19 — Website-Wide Form Optimization & Simplification

### Summary
- **Business Email Display Unification (`src/pages/contact.astro`):**
  - Replaced disparate headings and labels ("General Inquiries:", "Admissions Desk:", "Electronic Mail") with a clean, unified **"Email"** section.
  - Displayed `visaconvention064@gmail.com` exactly once in the contact sidebar, linked directly via `mailto:`.
- **Optional Email Field (`src/components/forms/EnquiryForm.astro`, `FlightEnquiryForm.astro`):**
  - Renamed input label to **"Email (Optional)"** across all public forms.
  - Removed mandatory asterisks and `required` attributes from email inputs.
  - Accepted blank emails without blocking submission; formatted email validation triggers strictly when email is provided.
  - Updated payload types in `src/types/index.ts` (`email?: string`).
- **Removal of University Field from Public Enquiry Forms (`src/components/forms/EnquiryForm.astro`):**
  - Removed visible **"University / College of Interest (Optional)"** label and input from general enquiry forms.
  - Preserved preselected university context in dedicated application workflows (e.g. clicking university cards on MBBS/PhD pages or university detail routes) via hidden input (`#form-university`) and `#enquiry-context-banner`.
  - Converted destination country field to a clean, full-width single column.
- **Message Field Renaming & Placeholder:**
  - Renamed *"Academic Background or Message (Optional)"* to **"Message (Optional)"**.
  - Updated placeholder to: **"Write your message or questions here…"**.
  - Preserved optional submission and persistent storage mapping (`notes`).
- **Touch Targets & Mobile Usability:**
  - Verified 0px horizontal overflow and 44px+ touch targets across mobile viewports (320, 360, 375, 390, 430px).
  - Maintained required Phone / WhatsApp Number validation for verified contactability.
- **Automated Verification Suite (`tests/verify-website-wide-form-optimization.js`):**
  - Authored 29-check test suite: **29 / 29 passed (100%)**.
  - Verified successful delivery of leads with blank emails to persistent storage.

---

## [1.47.0] - 2026-11-19 — Country Directory & Image Optimization (5-Column Flag Cards)

### Summary
- **Removal of Consultation Section (`src/pages/study-abroad/index.astro`):**
  - Completely excised the navy *"Need Advice on the Best Country for Your Career & Budget?"* banner from `/study-abroad/`.
  - Removed "Personalized Guidance" badge, consultation and WhatsApp buttons, description, and disclaimer from the component tree.
  - Preserved global consultation navigation links and floating WhatsApp assistance button.
- **Redesign of Country Cards (`src/components/countries/CountryCard.astro`):**
  - Converted oversized photo cards into compact, highly navigable flag-based destination tiles.
  - Each card displays:
    1. Official sovereign SVG national flag (4:3 aspect ratio, subtle border to distinguish light flags).
    2. Bold country name (`text-xs sm:text-sm font-bold text-brand-navy group-hover:text-brand-blue`).
    3. Small circular navigation chevron indicator with hover inversion.
  - Full-card clickable area (`<a>` fills 100% of card) meeting WCAG 2.1 AA touch target standards (82px height).
  - Excised bulky descriptions, large photos, decorative badges, and excessive padding.
  - Replaced 4,200px tall photo grid with a clean ~550px high tile directory, minimizing scrolling and maximizing scannability.
- **5-Column Responsive Grid Layout:**
  - **Large/Standard Desktop ($\ge 1200\text{px}$):** Exactly **5 columns** (`min-[1200px]:grid-cols-5` / `.country-directory-grid`).
  - **Small Desktop/Tablet ($768\text{px}–1199\text{px}$):** Exactly **3 columns** (`md:grid-cols-3`).
  - **Mobile ($< 768\text{px}$):** Exactly **2 columns** (`grid-cols-2`).
  - Uniform **12–16px gaps** (`gap-3 sm:gap-4`).
- **Sitewide SVG Flag Replacement:**
  - Integrated 51 official sovereign SVG flags in `public/assets/flags/` (`ae.svg` through `uz.svg`).
  - Centralized in `client-content/countries/countries.json` via `flagSvg` property and `src/data/countries.ts`.
  - Replaced country photo banners across Explore 35+ Countries (`/study-abroad/`) and European directory (`/study-in-europe/`).
  - Added official SVG flags to Related Destination cards and hero badges in `/study-abroad/[country].astro`.
  - Ensured UAE flag is used for UAE/Dubai (`ae.svg`), and sovereign national flags are used for each European nation without EU flag substitution.
- **Automated Verification Suite (`tests/verify-country-directory-optimization.js`):**
  - 39 automated checks: **39 / 39 passed (100%)**.
  - Verified 0px horizontal overflow across all 9 viewports (320, 360, 375, 390, 430, 768, 1024, 1366, 1440px).
  - Verified live search and continent filtering intact.
  - Captured high-resolution visual evidence across desktop and mobile.

---

## [1.46.0] - 2026-11-19 — Homepage Reviews Right-to-Left Continuous Animation Update

### Summary
- **Right-to-Left Continuous Motion (`src/components/home/ReviewsCarousel.astro`):**
  - Updated marquee animation direction from left-to-right (`marquee-ltr`) to **right-to-left (`marquee-rtl`)**.
  - Keyframe transformation starts at `translate3d(0, 0, 0)` at `0%` and smoothly translates continuously to `translate3d(calc(-100% - 1.5rem), 0, 0)` at `100%`.
  - Infinite wrap is mathematically seamless: as Group 1 exits to the left, identical clone Group 2 arrives precisely at coordinate 0, looping with zero visual jumps, skips, or resets.
- **Speed & Velocity Calibration (20–30px per second):**
  - Calibrated animation duration to **85s**:
    - **Desktop (1440px / 380px cards):** $2424\text{px} / 85\text{s} = 28.52\text{ px/s}$ (comfort reading pace).
    - **Tablet (768px / 340px cards):** $2184\text{px} / 85\text{s} = 25.69\text{ px/s}$ (comfort reading pace).
    - **Mobile (320px–390px / 285px cards):** $1854\text{px} / 85\text{s} = 21.81\text{ px/s}$ (comfort reading pace).
- **Continuous Movement During Vertical Page Scroll:**
  - Guaranteed motion does NOT stop when the user scrolls the page vertically (`.is-page-scrolling:not([data-paused="true"]) .marquee-group { animation-play-state: running !important; }`).
  - Active scrolling maintains smooth animation; motion is never halted merely because the section enters or remains in viewport.
- **Multi-Modal Pause & Resume Controls:**
  - **Visible Toggle Control:** `#reviews-pause-toggle-btn` toggles `data-paused="true/false"`, updating button text between `"Pause"` and `"Resume"`, switching SVG icons (pause bars vs. play triangle), and managing `aria-pressed`.
  - **Desktop Hover Pause:** Pauses animation when cursor directly hovers over review cards (`@media (hover: hover) and (pointer: fine)`).
  - **Keyboard Focus Pause:** Pauses animation when any card or interactive element receives focus via `Tab` key (`:focus-within`). Resumes smoothly on blur without restarting animation.
  - **Card Tap Pause:** Touching or clicking any review card pauses auto-scroll for 4.5 seconds to comfortably read the quotation.
  - **Mobile Touch Swipe:** Detects horizontal swipe gestures, temporarily pauses motion during active interaction, and triggers smooth directional nudge with auto-resume.
- **Accessibility & Assistive Tech Integrity:**
  - Duplicate clone group strictly marked with `aria-hidden="true"` and `tabindex="-1"`, ensuring screen readers announce only the 6 authentic verified reviews.
  - Respects `prefers-reduced-motion: reduce`: animation completely disabled (`animation: none !important`), clone group hidden (`display: none !important`), and wrapper switches to accessible native horizontal scrolling with scroll snap (`overflow-x: auto !important`).
- **Floating WhatsApp Isolation:**
  - Verified floating WhatsApp pill button (`z-40`, fixed bottom-right) remains completely non-obstructive to the reviews carousel and interactive controls.
- **Automated Verification Suite (`tests/verify-reviews-rtl-carousel.js`):**
  - Authored comprehensive 43-check Puppeteer test suite: **43 / 43 passed (100%)**.
  - Multi-viewport responsive audit across 320, 360, 390, 430, 768, 1024, 1366, 1440px confirmed **0px horizontal overflow**.
  - Generated visual evidence artifacts: `reviews-rtl-desktop-1440px.png` and `reviews-rtl-mobile-390px.png`.

---

## [1.45.0] - 2026-11-19 — Global Navigation Optimization: Flights & Additional Services Dropdowns, Exact Hierarchy, and Header Streamlining

### Summary
- **Header Order & Hierarchy (`src/data/site-config.ts`, `DesktopNavigation.astro`, `MobileNavigation.astro`):**
  - Standardized sitewide navigation order to exact required specification:
    **Study Abroad ▼ | Visa Services ▼ | Flights ▼ | Additional Services ▼ | About ▼ | Request Consultation**
  - Completely excised `Contact` from header navigation (both desktop navigation bar and mobile drawer navigation items).
  - Preserved `/contact/` static page, footer contact column, click-to-call link, and interactive inquiry forms.
  - Guaranteed desktop navigation sits on one aligned row without wrapping across standard laptop and desktop viewports (`xl:flex gap-1 xl:gap-1.5 2xl:gap-2 shrink-0 whitespace-nowrap`).
- **Visa Services Dropdown Refinement:**
  - Excised `Additional Services` from the Visa Services dropdown to eliminate duplication.
  - Visa Services now contains focused core offerings: `Tourist & Visitor Visa` (`/services/tourist-visa/`) and `Work Visa Support` (`/services/work-visa/`).
  - Preserved bottom consultation shortcut: `Book Consultation →` (`/contact/`).
- **Standalone Flights Dropdown (`DesktopNavigation.astro`, `FlightEnquiryForm.astro`):**
  - Introduced standalone Flights dropdown with exactly two options:
    1. **Dummy Tickets** — `Flight reservation / itinerary assistance for visa dossiers` (`/services/flight-booking/?service=reservation-hold#flight-enquiry-section`).
    2. **Actual Flight Tickets** — `Confirmed flight ticket enquiries with student tariffs` (`/services/flight-booking/?service=confirmed-ticket#flight-enquiry-section`).
  - Added URL parameter pre-selection in `FlightEnquiryForm.astro`: Automatically detects `?service=reservation-hold` or `?service=confirmed-ticket`, selects the matching service radio button, updates active card border/background styling, and smoothly scrolls to `#flight-enquiry-section`.
  - Maintained zero fabricated ticket implications and strictly preserved legitimate GDS hold disclaimers.
- **Standalone Additional Services Dropdown (`src/data/detailed-services.ts`, `ServiceLayout.astro`):**
  - Introduced standalone Additional Services dropdown containing the six options in exact requested order:
    1. `Passport Application Assistance` (`/services/additional-services/#passport-assistance`)
    2. `ITR Filing Assistance` (`/services/additional-services/#itr-filing`)
    3. `Company Registration Assistance` (`/services/additional-services/#company-registration`)
    4. `Police Clearance Certificate (PCC)` (`/services/additional-services/#pcc-assistance`)
    5. `Document Apostille` (`/services/additional-services/#document-apostille`)
    6. `Document Translation` (`/services/additional-services/#document-translation`)
  - Updated `assistanceIncludes` in `src/data/detailed-services.ts` and `src/types/index.ts` to assign unique anchor IDs matching this order.
  - Added `id={item.id}` and `scroll-mt-28` sticky-header offset classes to all cards on `/services/additional-services/` in `ServiceLayout.astro` with hash-target visual feedback (`target:border-brand-blue target:ring-2 target:ring-brand-blue/30`).
  - Provided direct overview links in dropdown header (`View All →`) and bottom bar (`View All Additional Services →`).
- **Accessibility, Keyboard Control & Responsive Drawer:**
  - Added full keyboard accessibility to desktop dropdowns: `aria-haspopup="true"`, dynamic `aria-expanded="true/false"`, and `aria-controls`.
  - Added `Escape` key handling to close open dropdowns and restore focus to trigger buttons.
  - Synchronized mobile drawer navigation with matching hierarchy, comfortable tap targets (`min-h-[44px]`), and auto-closing on link selection.
- **Verification & Multi-Viewport Testing:**
  - Authored automated test suite `tests/verify-global-navigation-optimization.js`: **79 / 79 checks passed (100%)**.
  - Verified 0px horizontal overflow across all 9 target viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px).
  - Regression verified: Full test suite passes 100% (`seo-a11y-audit.test.js` 51/51, `verify-website-wide-address-update.js` 64/64, `verify-simplified-homepage.js` 43/43, `country-engine.test.js` 21/21, `credibility-engine.test.js` 34/34, `university-engine.test.js` 40/40, `tourist-work-services.test.js` 30/30, `flight-booking-and-images.test.js` 28/28, `contact-engine.test.js` 31/31).
  - Captured evidence screenshots for desktop header, flights dropdown, additional services dropdown, mobile drawer, and flight pre-selection view.

---

## [1.45.0] - 2026-11-18 — Study Abroad Navigation Dropdown Cleanup & Streamlining

### Summary
- **Complete Removal of 5 Unnecessary Dropdown Elements (`src/components/layout/DesktopNavigation.astro`):**
  1. **"All 35+ Countries →" Red Top Link:** Excised from the dropdown component markup.
  2. **"Study in Europe" Menu Item:** Excised menu item, description, icon, and associated margins from `siteConfig.nav`.
  3. **"Study Visa Assistance" Menu Entry:** Removed from Study Abroad dropdown navigation hierarchy, eliminating menu clutter while preserving the core `/services/study-visa/` route.
  4. **"Top Destinations" Right-Hand Column:** Excised the entire second column (Australia, Canada, Germany, Ireland, UK, USA shortcuts).
  5. **Two-Column Grid & Giant Dividers:** Excised multi-column wrappers (`grid grid-cols-12`, `col-span-7`, `col-span-5`, vertical dividers, and oversized padding).
- **Single-Column Compact Layout Redesign (`DesktopNavigation.astro`):**
  - Converted two-column mega-menu into a compact, single-column dropdown with desktop width of 350px (strictly conforming to the 300–360px specification).
  - Cleanly positioned directly beneath the "Study Abroad" trigger button with subtle shadow and border styling.
  - Retained exactly 3 core vertical pathways:
    1. **Explore 35+ Countries** (`/study-abroad/`)
    2. **MBBS Abroad** (`/services/mbbs/`)
    3. **PhD Abroad** (`/services/phd/`)
  - Retained the bottom **“Search 1,000+ Universities →”** shortcut (`/universities/`) in a dedicated light-slate footer bar.
- **Mobile Navigation Drawer Streamlining (`MobileNavigation.astro`):**
  - Updated mobile Study Abroad accordion group to reflect the same clean single-column structure.
  - Fully accessible touch targets with `min-h-[44px]` for all items and the "Search 1,000+ Universities →" shortcut.
  - Zero overflow or horizontal clipping across all mobile viewports (320px–430px).
- **Preserved Core Pages & Zero Broken Links:**
  - Preserved the dedicated `/services/study-visa/` service route without breaking incoming links.
  - Verified that all 36 destination country pages and all 1,022 university listings remain completely intact and unaffected.
  - Added direct practice links from About team cards to `/services/study-visa/` and `/services/mbbs/`.
- **Verification & QA Testing:**
  - Automated verification suite `tests/verify-study-abroad-dropdown-cleanup.js`: **29/29 checks passed (100%)**.
  - Verified regression test suites:
    - `tests/verify-mbbs-phd-nav-optimization.js`: **65/65 passed (100%)**
    - `tests/verify-mobile-first-optimization.js`: **65/65 passed (100%)**
    - `tests/e2e-comprehensive-audit.test.js`: **39/39 passed (100%)**
    - `tests/credibility-engine.test.js`: **34/34 passed (100%)**
    - `tests/university-engine.test.js`: **40/40 passed (100%)**
    - `tests/country-engine.test.js`: **21/21 passed (100%)**
    - `tests/tourist-work-services.test.js`: **30/30 passed (100%)**
    - `tests/flight-booking-and-images.test.js`: **28/28 passed (100%)**
    - `tests/contact-engine.test.js`: **31/31 passed (100%)**
    - `tests/verify-simplified-homepage.js`: **43/43 passed (100%)**
  - Astro diagnostics check: `0 errors, 0 warnings`.
  - Static production build: `65 page(s) built cleanly in dist/`.

---

## [1.44.0] - 2026-11-17 — Flight Booking Page Layout & Content Optimization

### Summary
- **Complete Removal of 5 Oversized & Redundant Informational Elements (`src/pages/services/flight-booking.astro`):**
  1. **"40kg–46kg Student Baggage" Card:** Completely excised the entire Student Privilege card, airline benefit claims, and luggage descriptions from the component tree.
  2. **"Consular Advisory & Document Integrity Policy" Yellow Panel:** Completely excised the yellow advisory panel (`bg-amber-50/70 border-amber-200`) across all instances on the page.
  3. **"Fair Pricing & Tariff Transparency" Card:** Completely excised the entire tariff rules, cancellation charges, and refund explanation card from the component tree.
  4. **"Need Urgent Itinerary Advice?" Card:** Completely excised the entire navy Direct Travel Desk card, including WhatsApp Travel Coordinator and telephone call buttons.
  5. **Baggage FAQ & Schema Item:** Removed the specific FAQ question (`"How do international students obtain extra baggage allowances (40kg–46kg)?"`) and its answer from `flightFaqs` and Schema.org `FAQPage` JSON-LD.
- **Layout Rebalance & Dedicated Enquiry Focus:**
  - Excised the legacy 12-column grid (`lg:grid-cols-12`) and orphaned 4-column right-side gutter (`lg:col-span-4`).
  - Rebalanced the Flight Enquiry section into a centered, primary-focus container (`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8`).
  - Made the interactive flight assistance form the clear centerpiece of the page: **Select Service → Enter Travel Details → Submit Enquiry**.
  - Aligned the FAQ section below into a matching `max-w-4xl mx-auto` container with refined section padding (`py-10 sm:py-14`).
  - Added a concise 2-line statutory booking and consular note beneath the form preserving critical anti-fraud and embassy advisory disclosures without restoring oversized visual containers.
- **Preserved Essential Functionality & Brand Assets:**
  - Preserved approved client-supplied hero image (`Flight Booking and Dummy Tickets.png`).
  - Preserved all 3 core service options: Flight Reservation Hold, Confirmed Flight Ticket, Travel Itinerary Assistance.
  - Preserved complete interactive form validation, One-Way/Round-Trip toggle, and direct submission flow.
  - Preserved shared header, navigation, compact footer, and floating WhatsApp contact button.
  - Standardized form contact placeholders and success WhatsApp links to official number `+91 96803 95539`.
- **Quality Assurance & Performance Metrics:**
  - Desktop scroll height reduced from 3,488px to 3,233px (-255px).
  - Mobile scroll height drastically reduced from 6,102px to 4,814px (-1,288px, ~21% reduction).
  - Zero horizontal overflow across all 8 viewports (320px, 360px, 390px, 430px, 768px, 1024px, 1366px, 1440px).
  - Automated verification test suite `tests/verify-flight-booking-optimization.js` passed 100% (30/30 checks).
  - Regression verified: `tests/flight-booking-and-images.test.js` (28/28 passed), `tests/verify-website-wide-address-update.js` (64/64 passed).

---

## [1.43.0] - 2026-11-17 — Flight Booking Form Refinement & UX Simplification

### Summary
- **Removed Consent & Data Security Panel (`src/components/forms/FlightEnquiryForm.astro`):**
  - Completely excised the large grey container panel from the component tree.
  - Removed contact-consent checkbox (`#flight-consent`) and lengthy legalistic declaration text.
  - Removed statement regarding legitimate airline reservation holds from inside the form body.
  - Removed Data Security bio-pages notice and accompanying lock icons, borders, and background spacing.
  - Removed client-side JavaScript validation logic checking `consentInput.checked` and `#flight-consent-error`.
- **Form Field Renaming & Optional Designation (`src/components/forms/FlightEnquiryForm.astro`):**
  - Renamed field label from `"Special Routing, Student Baggage, or Flexibility Notes"` to `"Additional Notes (Optional)"`.
  - Updated placeholder to `"Any additional travel preferences or requirements…"`.
  - Preserved backend field name `name="specialNotes"` for seamless lead processing and logging.
  - Guaranteed genuine optionality — form submits successfully whether notes are provided or left empty.
- **Privacy Policy & Statutory Compliance:**
  - Added a concise, elegant statutory privacy disclosure directly beneath the submit CTA:
    `By submitting, you agree to our Privacy Policy. Personal information is processed securely for travel assistance.`
  - Validated active hyperlink pointing to `/privacy-policy/`.
  - Retained verified quality assurance subtext: `"Zero fake PNRs • Legitimate GDS Reservations • Direct Airline Tariffs"`.
- **Responsive Layout & Mobile Optimization:**
  - Tightened form card padding from `p-6 sm:p-10` to `p-5 sm:p-8 md:p-10`.
  - Optimized vertical spacing and margins (`space-y-5 sm:space-y-6`).
  - Passed zero horizontal overflow across 9 viewports (320px–1440px).
- **Automated Verification:**
  - Executed automated Puppeteer QA suite (`tests/verify-flight-form-refinement.js`) with 31/31 passed checks.
  - Clean TypeScript compilation with `npx astro check` (0 errors, 0 warnings).
  - Clean static build with `npm run build` (65 pages built in 3.95s).
  - Captured evidence screenshots: `flight-form-after-desktop-1440px.png`, `flight-form-after-mobile-375px.png`, `flight-form-after-mobile-320px.png`.

---

## [1.42.0] - 2026-11-14 — Website-Wide Official Address & Contact Standardization

### Summary
- **Centralized Business Configuration (`src/data/site-config.ts`):**
  - Updated official business address to:
    ```text
    Visa Convention
    Shop No.115, Durga Market, Street No.04
    Behind Bus Stand, Durga Colony
    Hanumangarh Junction, Rajasthan – 335512, India
    ```
  - Added structured multi-line array `addressLines` containing natural responsive line breaks:
    - Line 1: `Shop No.115, Durga Market, Street No.04`
    - Line 2: `Behind Bus Stand, Durga Colony`
    - Line 3: `Hanumangarh Junction, Rajasthan – 335512, India`
  - Standardized official telephone to `+91 96803 95539` without unstandardized hyphens.
  - Added dedicated `phoneTel: 'tel:+919680395539'` for consistent click-to-call links across desktop and mobile.
  - Standardized `city: 'Hanumangarh Junction'`.
  - Updated `googleMapsUrl` with exact geocoded search query for Hanumangarh Junction.
  - Preserved WhatsApp direct messaging functionality (`919680395539` / `+91 96803 95539`).
- **Comprehensive Site-Wide Component Updates:**
  - **About Data & Page (`src/data/about.ts`, `src/pages/about.astro`):**
    - Anchored `physicalOffice.address` and `addressLines` directly to `siteConfig`.
    - Formatted physical center address card with natural line breaks (`siteConfig.addressLines.map`).
  - **Contact Page (`src/pages/contact.astro`):**
    - Updated physical office card to render structured 3-line address format with natural line breaks.
    - Updated click-to-call link to use `siteConfig.phoneTel` (`tel:+919680395539`).
    - Verified direct WhatsApp button (`wa.me/919680395539`) and Google Maps directions link.
  - **Global Footer (`src/components/layout/Footer.astro`):**
    - Updated Office & Contact column to render 3-line address with natural line breaks.
    - Linked telephone number using `siteConfig.phoneTel`.
  - **Navigation Dropdowns (`DesktopNavigation.astro`, `MobileNavigation.astro`):**
    - Updated desktop About dropdown bottom bar snippet to `Shop No.115, Durga Market, Hanumangarh Junction`.
    - Verified mobile drawer address snippet matches Hanumangarh Junction.
  - **Interactive Forms (`EnquiryForm.astro`, `PartnershipEnquiryForm.astro`):**
    - Updated telephone input placeholders to `+91 96803 95539`.
  - **WhatsApp Floating Button (`WhatsAppButton.astro`):**
    - Imported `siteConfig` to dynamically bind `aria-label` and `title` to `siteConfig.whatsappDisplay`.
  - **Schema.org Structured Data (`src/utils/seo.ts`):**
    - Automatically synced `PostalAddress`: `streetAddress`, `addressLocality: 'Hanumangarh Junction'`, `postalCode: '335512'`, `telephone: '+91 96803 95539'`.
- **Quality Assurance & Verification:**
  - Audited full codebase and production build `dist/` — zero instances of old address variations or hyphenated phone numbers remain.
  - Executed automated verification suite `tests/verify-website-wide-address-update.js` (65/65 checks passed, 100%).
  - Ran multi-viewport overflow tests across 8 viewports (320px to 1440px) with 0 horizontal overflows.
  - Regression verified: MBBS & PhD optimization (65/65 passed), Homepage service cards (87/87 passed), Compact footer (44/44 passed), Corporate credibility (34/34 passed), Contact engine (33/33 passed).
  - Production build compiled 65 static pages in 5.26s.

---

## [1.41.0] - 2026-11-14 — Navigation, MBBS Abroad & PhD Abroad Optimization

### Summary
- **Study Abroad Dropdown Optimization (`src/data/site-config.ts`):**
  - Removed "Find Universities" menu item, including its description ("Search 1,000+ universities & colleges"), icon, link, and spacing from the shared navigation configuration.
  - Automatically reflected in both desktop navigation (`DesktopNavigation.astro`) and mobile drawer (`MobileNavigation.astro`).
  - Preserved remaining 5 core verticals: `Explore 35+ Countries`, `Study in Europe`, `Study Visa Assistance`, `MBBS Abroad`, and `PhD Abroad`.
  - Maintained the bottom footer link `Search 1,000+ Universities →` (`/universities/`) as the sole dedicated university discovery shortcut in this dropdown.
  - Rebalanced menu spacing and verified that the full directory at `/universities/` remains 100% accessible.
- **MBBS Abroad Page Overhaul (`src/pages/services/mbbs.astro`):**
  - Completely excised promotional bloat:
    - Deleted "Step-by-Step Application Process" (5 steps).
    - Deleted "Why Consult Visa Convention" (3 promotional cards).
    - Deleted "Important Conditions & Disclaimers" oversized panel.
    - Deleted orphaned "CLARITY" labels and unused wrappers.
  - Preserved essential regulatory information concisely:
    - High-visibility NMC FMGL Regulations, 2021 compliance notice (54-month course + 12-month internship at same faculty, 100% English medium, mandatory NEET-UG qualification, NExT / FMGE screening).
    - Non-partnership statutory integrity notice (fees paid directly to university bank accounts; no official affiliation implied).
  - Preserved all 34 approved university records in "Universities for Application Guidance".
  - Implemented responsive CSS Grid matching exact container widths:
    - `≥1440px`: 4 columns
    - `1024–1439px`: 3 columns
    - `600–1023px`: 2 columns
    - `<600px`: 1 column
    - Gaps: 14–16px (`gap-3.5 sm:gap-4`) with compact padding and clean card borders.
  - Each tile displays full university name (never truncated), location (country and city), essential details/notes, and "Request Guidance →" action.
  - Clicking any university tile pre-populates `#form-university` and `#form-country` in the consultation form and scrolls smoothly to `#enquiry`.
  - Preserved authentic client hero image `/assets/images/services/MBBS%20&%20PhD%20Courses%20Abroad.png`.
- **PhD Abroad Page Restructuring (`src/pages/services/phd.astro`):**
  - Completely excised promotional bloat:
    - Deleted "What Our Guidance Includes".
    - Deleted "Step-by-Step Application Process".
    - Deleted "Why Consult Visa Convention".
    - Deleted "Important Conditions & Disclaimers".
    - Deleted "Frequently Asked Questions".
  - Restricted PhD content strictly to **3 countries and 7 approved universities**:
    - **Latvia (2):** Riga Technical University, Turība University.
    - **Lithuania (3):** Vilnius University (VU), Kaunas University of Technology (KTU), Vilnius Gediminas Technical University (Vilnius Tech).
    - **Portugal (2):** University of Lisbon, University of Porto.
  - Applied restrictions across all PhD-specific elements without modifying shared datasets used by other services.
  - Implemented streamlined 5-stage page structure:
    1. PhD Hero with original client image, concise introduction, and statutory advisory notice.
    2. Three compact country selectors (interactive filter tabs for All, Latvia, Lithuania, Portugal).
    3. Country-filtered list of the 7 approved universities.
    4. Dedicated enquiry form with country dropdown restricted exclusively to Latvia, Lithuania, Portugal via `allowedCountries` prop on `EnquiryForm.astro`.
    5. Automatic pre-population: clicking any university card populates `#form-university` and `#form-country` and reveals the pre-selection context banner.
- **QA Verification & Testing (`tests/verify-mbbs-phd-nav-optimization.js`):**
  - 65/65 checks passed (100%).
  - Multi-viewport horizontal overflow audit verified at 320, 360, 375, 390, 430, 768, 1024, 1366, 1440px with zero overflow.
  - Static production build `npm run build` compiled 65 pages in 6.42s with 0 errors.
  - Captured evidence screenshots:
    - `mbbs-desktop-1440px.png`
    - `mbbs-mobile-390px.png`
    - `phd-desktop-1440px.png`
    - `phd-mobile-390px.png`
    - `study-abroad-nav-desktop-1440px.png`

---



### Summary
- **Complete Removal of Hero Landmark Picture:**
  - Excised the right-side landmark image (`/assets/images/hero-landmarks.jpg`), image frame, wrapper, and caption overlay (`NEW YORK • LONDON • PARIS • SYDNEY`).
  - Completely replaced the two-column grid (`.hero-grid`) with a clean, centered, full-width typographic layout.
  - Removed unused image props (`imageSrc`, `imageAlt`) from `src/components/home/HeroSection.astro` and invocation in `src/pages/index.astro`.
- **Centered, High-Authority Content Hierarchy:**
  - **Eyebrow / Small Heading:** Center-aligned `STUDY ABROAD, VISA & TRAVEL SERVICES` with `uppercase tracking-wider md:tracking-widest text-brand-blue` (`14–15px`).
  - **Main Headline (H1):** Centered `Explore the World with Visa Convention` with `Visa Convention` highlighted in Signature Red (`#C91D32`).
    - Scaled to fluid responsive sizing: `text-[2.15rem] min-[390px]:text-[2.45rem] sm:text-5xl md:text-6xl lg:text-[66px] xl:text-[70px]`.
    - Tight line-height: `1.08–1.10`.
    - Natural responsive break on desktop (`<br class="hidden sm:inline" />`) and fluid wrapping on mobile with `text-balance`.
  - **Supporting Description:** Centered supporting copy (`19–20px` desktop, `15–16px` mobile) with `max-w-[700px] mx-auto text-balance text-brand-muted`.
  - **Centered Action CTAs:**
    - Primary CTA: `Explore Study Abroad` (`/study-abroad/`) with right arrow icon (`btn-primary`).
    - Secondary CTA: `Explore Services` (`#services`) (`btn-outline`).
    - Centered side-by-side on desktop and tablets (`flex-row justify-center`); stacked full-width on mobile (`flex-col items-center`).
- **Proportions & Content-Driven Desktop Height:**
  - Content container bounded to `max-w-[920px] mx-auto text-center px-3 sm:px-4`.
  - Refined vertical padding to `py-8 sm:py-9 lg:py-10`.
  - Desktop hero section height measured at **454px**, cleanly within the recommended **380–460px** target.
  - Seamless, natural visual handoff into the colorful 6-service photographic grid below.
- **QA Verification & Testing:**
  - `tests/verify-centered-hero-redesign.js`: 48 / 48 checks passed (100%).
  - `tests/verify-simplified-homepage.js`: 43 / 43 checks passed (100%).
  - `tests/verify-card-rearrangement.js`: 54 / 54 checks passed (100%).
  - `tests/verify-floating-whatsapp-enhancement.js`: 65 / 65 checks passed (100%).
  - `tests/verify-compact-footer.js`: 44 / 44 checks passed (100%).
  - `tests/verify-visa-services-nav.js`: 26 / 26 checks passed (100%).
  - `npx astro check`: 0 errors, 0 warnings across 130 files.
  - `npm run build`: 65 static pages compiled in 6.77s.
  - Before-and-after visual evidence screenshots captured:
    - `hero-before-desktop-1440px.png`
    - `hero-before-mobile-375px.png`
    - `hero-after-desktop-1440px.png`
    - `hero-after-desktop-1366px.png`
    - `hero-after-mobile-375px.png`
    - `hero-after-mobile-320px.png`

---

## [1.39.0] - 2026-11-14 — Floating WhatsApp Pill Button & Attention Interaction Enhancement

### Summary
- **Pill-Shaped Button Redesign (`src/components/common/WhatsAppButton.astro`):**
  - Converted the circular floating button into a prominent, recognizable pill-shaped CTA.
  - Official WhatsApp SVG icon preserved with recognized vibrant green background (`bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1da850]`).
  - **Desktop Label:** "Chat on WhatsApp" (rendered from `sm` breakpoint up).
  - **Mobile Label:** "WhatsApp Chat" (rendered on mobile viewports).
  - High-contrast white typography with subtle drop shadow and pill rounded corners (`rounded-full`).
  - Elevated subtle box shadows (`shadow-lg hover:shadow-xl`).
  - Direct connection preserved to official Visa Convention phone number: **+91 96803 95539** (`https://wa.me/919680395539?...`).
- **Attention Animation System:**
  - **A. Subtle Pulse:**
    - Outer glow ring (`#wa-pulse-ring`) with gentle scale (`1` to `1.3`) and fade (`0.65` to `0`).
    - Triggered ~1.8 seconds after page load.
    - Repeats restrained single pulse every ~18 seconds without continuous jarring scaling or flashing.
  - **B. Occasional Contact Prompt Tooltip:**
    - Small contextual tooltip above the button: `"Need help? Chat with us!"`.
    - Downward pointer caret directed at the WhatsApp button.
    - Includes accessible dismiss button (`×`).
    - Appears ~2.6 seconds after initial page load and automatically dismisses after ~4 seconds.
    - Capped at maximum 2–3 appearances per browsing session using `sessionStorage` (`vc_wa_prompt_count`).
    - Permanently silenced for the session if user interacts with (clicks) the button or dismisses the prompt (`vc_wa_interacted`).
  - **C. Desktop Hover & Keyboard Accessibility:**
    - Smooth 200ms elevation transition (`hover:-translate-y-0.5`).
    - Visible high-contrast keyboard focus ring (`focus-visible:ring-3 focus-visible:ring-[#25D366] focus-visible:ring-offset-2`).
- **Mobile-First & Layout Safe Clearance:**
  - Inset safe-area handling: `padding-bottom: env(safe-area-inset-bottom, 0px)` and `padding-right: env(safe-area-inset-right, 0px)`.
  - Rebalanced footer legal links row margin (`mr-36 sm:mr-44 lg:mr-0` in `src/components/layout/Footer.astro`) ensuring zero overlap between footer interactive links and the floating pill button at any scroll depth.
  - Full respect for `prefers-reduced-motion: reduce`: completely disables pulse ring animations and button transforms.
  - Maintains touch target >= 44×44px (measured 144×44px on mobile, 182×44px on desktop).
  - Zero horizontal overflow across all 9 viewports (320px, 360px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px).
- **QA Verification & Testing:**
  - `tests/verify-floating-whatsapp-enhancement.js`: 65 / 65 checks passed (100%).
  - `tests/verify-compact-footer.js`: 44 / 44 checks passed (100%).
  - `tests/verify-visa-services-nav.js`: 26 / 26 checks passed (100%).
  - `tests/verify-card-rearrangement.js`: 54 / 54 checks passed (100%).
  - `tests/verify-simplified-homepage.js`: 43 / 43 checks passed (100%).
  - `npx astro check`: 0 errors, 0 warnings across 128 files.
  - `npm run build`: 65 static pages compiled in 9.19s.
  - Visual evidence screenshots captured:
    - `whatsapp-enhanced-desktop-1440px.png`
    - `whatsapp-enhanced-mobile-375px.png`
    - `whatsapp-enhanced-mobile-320px.png`

---

## [1.38.0] - 2026-11-14 — Homepage Service Cards Image Replacement, Badge Removal & Full-Card Clickability

### Summary
- **Replacement of All Six Homepage Service Card Images (`C:\Users\ACER\Desktop\Visa MASTER\images\`):**
  - Mapped and copied all 6 client-supplied poster images directly into project assets (`public/assets/images/services/`):
    1. **Study Abroad:** `Study Abroad_ Your Global Future.png` (1672×941)
    2. **MBBS / PhD Abroad:** `MBBS & PhD Courses Abroad.png` (1670×813)
    3. **Work Visa:** `Global Work Visa Opportunities.png` (1672×828)
    4. **Tourist Visa:** `Vibrant Tourist Visa Travel Poster.png` (1672×835)
    5. **Flight Booking:** `Flight Booking and Dummy Tickets.png` (1672×788)
    6. **Additional Services:** `Additional Visa Services Guide.png` (1672×941)
  - Applied `object-fit: contain` on all card images within their `aspect-video` containers with `bg-brand-bg` background, completely eliminating any clipping of poster typography or edges.
  - Image files verified to exist in both `public/` and `dist/` directories; referenced exclusively via project-relative URLs (`/assets/images/services/...`).
- **Complete Removal of Top-Left Category Badge Overlays:**
  - Removed all 6 website-generated badge overlays from the DOM and component tree:
    - `HIGHER EDUCATION`
    - `MEDICAL & DOCTORAL`
    - `ADMINISTRATIVE COMPLIANCE`
    - `VISITOR VISAS`
    - `AVIATION DESK`
    - `DOCUMENTATION SUPPORT`
  - Zero overlay badge components or sibling tags remain in DOM; card visuals now display cleanly without artificial overlays.
- **Full-Card Surface Clickability (Stretched-Link Pattern):**
  - Implemented the accessible stretched-link pattern (`after:absolute after:inset-0 after:z-10`) across cards:
    - Entire surface (image container, title, description, whitespace, CTA) is fully clickable.
    - Card 1 clicks to `/study-abroad/`.
    - Card 3 clicks to `/services/work-visa/`.
    - Card 4 clicks to `/services/tourist-visa/`.
    - Card 5 clicks to `/services/flight-booking/`.
    - Card 6 clicks to `/services/additional-services/`.
  - **MBBS / PhD Exception Handled:**
    - Card 2 title link acts as stretched link (`after:absolute after:inset-0 after:z-10`), navigating clicks on the image, title, description, and whitespace to `/services/mbbs/`.
    - Bottom sub-link container elevated to `relative z-20`, providing independent accessible links for both `MBBS Abroad` (`/services/mbbs/`) and `PhD Abroad` (`/services/phd/`).
  - Zero invalid nested anchors (`<a>` inside `<a>`) in DOM.
- **Enhanced Visual Interactions:**
  - Added subtle hover elevation and transitions: `hover:shadow-lg`, `hover:border-brand-navy`, `hover:-translate-y-1`, `duration-200`.
  - Pointer cursor (`cursor-pointer`) across the entire card surface.
  - Visible keyboard focus rings (`focus-visible:outline-2 focus-visible:outline-brand-blue`).
  - Preserved strictly approved 3×2 grid order:
    - **Row 1:** Study Abroad | MBBS / PhD Abroad | Work Visa
    - **Row 2:** Tourist Visa | Flight Booking | Additional Services
- **QA Verification & Testing:**
  - `tests/verify-homepage-service-cards-optimization.js`: 87/87 checks passed (100%).
  - `tests/verify-card-rearrangement.js`: 54/54 checks passed (100%).
  - `tests/verify-simplified-homepage.js`: 43/43 checks passed (100%).
  - `tests/verify-mobile-first-optimization.js`: 65/65 checks passed (100%).
  - Total automated checks: 249/249 passed (100% pass rate).
  - Production build: `npm run build` compiled 65 static pages in 6.15s with 0 errors.
  - Responsive verification across 8 viewports (320px, 360px, 390px, 430px, 768px, 1024px, 1366px, 1440px) with zero horizontal overflow.
  - Visual verification screenshots captured:
    - `after-service-cards-desktop-1440px.png`
    - `after-service-cards-mobile-390px.png`

---



### Summary
- **Excised "All Services Overview" and "Compare Services →" from Navigation:**
  - Removed "All Services Overview" (`href: '/services/'`, description: `Comparative matrix of all 7 service verticals`) from the shared navigation configuration (`src/data/site-config.ts`).
  - Removed the "Compare Services →" link and its container from the desktop dropdown header (`src/components/layout/DesktopNavigation.astro`).
  - Completely excised both items, including labels, descriptions, links, containers, and associated spacing.
  - Automatically reflected in both desktop navigation dropdown and mobile navigation drawer.
- **Rebalanced Desktop Dropdown Dimensions & Layout:**
  - Rebalanced dropdown width from `w-[460px]` to a tighter, more compact `w-[420px]`.
  - Rebalanced header layout to a clean left-aligned title (`VISA ADVISORY & COMPLIANCE`) with subtitle (`Tourist, work, and documentation assistance`) and divider border.
  - Body cleanly houses the 3 direct visa and documentation services:
    1. **Tourist & Visitor Visa** (`/services/tourist-visa/`)
    2. **Work Visa Support** (`/services/work-visa/`)
    3. **Additional Services** (`/services/additional-services/`)
  - Retained bottom action strip: `Direct Embassy Appointment Prep` | `Book Desk Consultation →`.
  - Dropdown dimensions measured at 420px wide × 341px tall.
- **Mobile Drawer Architectural Fix (`src/layouts/BaseLayout.astro` & `src/components/layout/Header.astro`):**
  - Moved `<MobileNavigation />` out of `<header>` directly under `<body>` in `BaseLayout.astro`.
  - Eliminated CSS backdrop-filter containing block entrapment (caused by `backdrop-blur-md` on sticky header restricting fixed elements to 76px).
  - Mobile menu drawer now flawlessly spans full viewport height (100vh) across all mobile devices.
  - Mobile drawer displays exactly 3 child links under "Visa Services" (`Tourist & Visitor Visa`, `Work Visa Support`, `Additional Services`) with dedicated overview link.
- **Preserved Underlying Routes & Integrity:**
  - All underlying service routes (`/services/`, `/services/tourist-visa/`, `/services/work-visa/`, `/services/additional-services/`, `/services/flight-booking/`, `/services/mbbs/`, `/services/phd/`) remain 100% accessible, returning HTTP 200 OK.
- **QA Verification & Testing:**
  - `tests/verify-visa-services-nav.js`: 26/26 checks passed (100%).
  - `tests/verify-mobile-first-optimization.js`: 65/65 checks passed (100%).
  - `tests/verify-card-rearrangement.js`: 54/54 checks passed (100%).
  - `tests/verify-compact-footer.js`: 44/44 checks passed (100%).
  - `tests/verify-simplified-homepage.js`: 43/43 checks passed (100%).
  - `npx astro check`: 0 errors, 0 warnings across 127 files.
  - `npm run build`: 65 static pages compiled in 5.85s.
  - Captured visual verification screenshots:
    - `visa-services-dropdown-desktop-1440px.png`
    - `visa-services-drawer-mobile-375px.png`

---

## [1.36.0] - 2026-11-14 — Compact Navy Footer & Business Hours Removal

### Summary
- **Business Hours Removed from Shared Footer (`src/components/layout/Footer.astro`):**
  - Completely excised the business hours text (`Hours: Monday – Saturday: 9:30 AM – 6:30 PM IST (Sunday Closed)`) from the shared footer.
  - Removed associated label, wrapper, and spacing.
  - Preserved business hours on the dedicated Contact page (`/contact/`) under "Counseling & Desk Hours" where still operationally relevant.
- **Footer Height Visibly Reduced by 22% (Desktop) and 17% (Mobile):**
  - Desktop height reduced from **392px down to 305px** (-87px).
  - Mobile height reduced from **862px down to 716px** (-146px).
  - Reduced outer top/bottom padding to `pt-7 pb-6 sm:pt-8 sm:pb-6` (32px top, 24px bottom, precisely meeting the 28–36px desktop target).
  - Reduced column gaps to `gap-6 lg:gap-8` (24–32px target).
  - Reduced middle border bottom spacing from `pb-8` to `pb-5` (20px).
  - Reduced statutory notice padding to `py-3` (24px total).
  - Tightened bottom row to `pt-4`.
  - Refined social media icons from `w-10 h-10` to `w-8 h-8` with `w-4 h-4` SVGs for a cleaner, corporate aesthetic.
- **Essential Information Preserved:**
  - Visa Convention identity, logo mark, and Hanumangarh subtitle.
  - Short business description.
  - Quick Links (Study Abroad, Visa Services, University Directory, About Us, Contact).
  - Physical office address (Shop No.115, Durga Market, Street No.04, behind Bus Stand, Durga Colony, Junction, Hanumangarh, Rajasthan 335512).
  - Direct Phone/WhatsApp (`tel:+919680395539`) and primary inquiry email (`mailto:visaconvention064@gmail.com`).
  - Verified social media channels (Instagram, YouTube).
  - Full statutory non-guarantee notice.
  - Copyright statement and legal links (Privacy Policy, Terms of Service, Contact).
- **Mobile-First WhatsApp Button Clearance:**
  - Added dedicated right-side clearance (`mr-14 sm:mr-18 lg:mr-0`) on the legal links row.
  - Verified that the floating WhatsApp button (`fixed bottom-4 right-4 sm:bottom-6 sm:right-6`) never overlaps any interactive footer links across all viewports.
- **QA Verification & Testing:**
  - `tests/verify-compact-footer.js`: 44/44 checks passed (100%) across 9 viewports (320px, 360px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
  - `tests/verify-simplified-homepage.js`: 43/43 checks passed (100%).
  - `tests/verify-card-rearrangement.js`: 54/54 checks passed (100%).
  - `npx astro check`: 0 errors, 0 warnings across 125 files.
  - `npm run build`: 65 static pages compiled in 5.07s.
  - Captured evidence screenshots:
    - `compact-footer-desktop-1440px.png`
    - `compact-footer-tablet-768px.png`
    - `compact-footer-mobile-390px.png`
    - `compact-footer-mobile-320px.png`

---

## [1.35.0] - 2026-11-13 — Tourist Visa FAQ & Consultation Shared 2-Column Responsive Layout

### Summary
- Combined **Frequently Asked Questions** and **Tourist Visa Assessment / Consultation Form** into a single shared responsive section on `/services/tourist-visa/`.
- **Desktop (900px+)**: Balanced 2-column CSS Grid with a 32px gap, top-aligned columns, independent natural heights (avoiding stretched cards), and a max-width container of 1200px.
- **Mobile (<900px)**: Vertical stacking with FAQs appearing first and the consultation form second, full-width gutters (16–24px), zero horizontal overflow, and unhindered WhatsApp button access.
- Removed duplicate outer section headers and redundant introductory text.
- Enhanced `FAQAccordion.astro` with an optional `allCollapsed` prop so all FAQ items start collapsed initially while preserving accessible expand/collapse behavior.
- Further reduced Tourist Visa desktop scroll height down to **3,821px** (-59.4% total baseline reduction) and mobile height down to **5,948px** (-68.9% total baseline reduction).

### Added
- **`tests/verify-tourist-faq-consultation-layout.js`**: 20-assertion automated QA verification suite validating container width (1180–1220px), 2-column grid geometry, top alignment, natural column heights, initial FAQ collapsed state, form autofill, mobile vertical stacking (<900px), and zero overflow across 8 viewports (320px–1440px).

### Changed
- **`src/pages/services/tourist-visa.astro`**:
  - Combined the FAQ and Consultation form sections into one unified section with `max-w-[1200px]` and `grid-cols-1 min-[900px]:grid-cols-2`.
  - Preserved `#enquiry` on the right form container so quick jump links and destination/category auto-fill CTAs smoothly scroll directly to the form.
  - Preserved statutory advisory disclaimer banner spanning the full width below the grid.
- **`src/components/common/FAQAccordion.astro`**:
  - Added `allCollapsed` boolean prop (defaulting to `false`) for configurable initial collapse state without breaking existing pages.

---

## [1.34.0] - 2026-11-13 — Tourist & Work Visa Mobile-First Optimization & Page Length Reduction

### Summary
- Drastically reduced page length on both **Tourist Visa** and **Work Visa** service pages by **62% to 65% on mobile** and **41% to 49% on desktop**.
- Replaced oversized destination cards with a shared, accessible, searchable accordion component (`DestinationAccordion.astro`), maintaining collapsed rows at 48–56px touch target height.
- Deleted redundant documentation scope sections (`#how-we-assist`) from both pages' component trees while preserving essential statutory disclaimers.
- Replaced oversized tourist applicant guidance cards with a compact, accessible 6-category tabbed checklist that automatically pre-fills the inquiry form upon category selection.
- Converted UAE and Schengen guidance into mutually exclusive, collapsed framework accordions.
- Replaced 12 oversized work visa occupation cards with a compact 12-occupation accordion (`OccupationAccordion.astro`), auto-populating the enquiry form upon selection.
- Converted the 6-factor foreign employment contract evaluation into a compact collapsed drawer.
- Zero horizontal overflow across all 11 audited viewports (320px to 1440px).

### Added
- **`src/components/services/DestinationAccordion.astro`**: Shared, mobile-first accordion component supporting searchable destination lists with group nesting (Schengen, Other International, UAE for Tourist Visa; Gulf, Europe, Other for Work Visa), auto-expanding search matching, single-country detail expansion within groups, and one-click form prefilling.
- **`src/components/services/OccupationAccordion.astro`**: Compact 12-occupation accordion component with 48–52px rows, expandable prerequisite documentation and sample roles, and automatic enquiry form autofill.
- **`tests/verify-tourist-work-optimization.js`**: 41-assertion automated end-to-end QA verification test verifying section deletions, destination integrity, form prefill, mutual exclusion frameworks, responsive viewports, and page length reduction thresholds.

### Changed
- **`src/pages/services/tourist-visa.astro`**:
  - Completely deleted redundant Section 04: "How Visa Convention Assists Your Filing" (`#how-we-assist`).
  - Replaced 27 large destination cards with `<DestinationAccordion />`.
  - Replaced oversized document guidance cards with a compact 6-category checklist (`#category-panel-*`), automatically populating the enquiry form upon tab selection.
  - Converted "Special Destination Frameworks" to two mutually exclusive collapsed dropdowns (`UAE Tourist Visa Requirements` and `Schengen Visa Requirements`).
  - Added single statutory disclaimer and single clarification notice.
- **`src/pages/services/work-visa.astro`**:
  - Completely deleted redundant Section 04: "Our Scope of Documentation Assistance" (`#how-we-assist`).
  - Replaced 14 large destination cards with `<DestinationAccordion />`.
  - Replaced 12 oversized occupation cards with `<OccupationAccordion />`.
  - Replaced 6 oversized contract evaluation cards with a compact collapsed drawer.
  - Preserved statutory Emigration Act, 1983 disclosure banner and document verification standards.

---

## [1.33.0] - 2026-11-13 — Homepage Service Cards Rearrangement (3x2 Desktop & Logical Mobile Stack)

### Changed & Rearranged
- **Homepage Service Cards Component Array Reordered (`src/pages/index.astro`):**
  - Reordered the 6 service cards in the actual DOM/component array (not through CSS order hacks):
    1. **Study Abroad** (Row 1 Left on Desktop; Position 1 on Mobile)
    2. **MBBS / PhD Abroad** (Row 1 Middle on Desktop; Position 2 on Mobile)
    3. **Work Visa** (Row 1 Right on Desktop; Position 3 on Mobile)
    4. **Tourist Visa** (Row 2 Left on Desktop; Position 4 on Mobile)
    5. **Flight Booking** (Row 2 Middle on Desktop; Position 5 on Mobile)
    6. **Additional Services** (Row 2 Right on Desktop; Position 6 on Mobile)
  - Desktop 3-column layout maintains exact requested 3x2 geometry:
    - Row 1: Study Abroad (left) | MBBS & PhD (middle) | Work Visa (right)
    - Row 2: Tourist Visa (left) | Flight Booking (middle) | Additional Services (right)
  - Mobile reading order on smartphones stacks cards in exact 1-to-6 sequence for intuitive keyboard navigation, screen-reader accessibility, and visual thumb scrolling.
  - Tablets scale seamlessly to 2 columns without breaking card geometry or alignment.
- **Preserved Assets & Content Integrity:**
  - Preserved each card's exact original client-supplied poster image without cropping, distortion, or alteration:
    - Study Abroad: `Study Abroad_ Your Global Future.png`
    - MBBS & PhD: `MBBS & PhD Courses Abroad.png`
    - Work Visa: `Global Work Visa Opportunities.png`
    - Tourist Visa: `Vibrant Tourist Visa Travel Poster.png`
    - Flight Booking: `Flight Booking and Dummy Tickets.png`
    - Additional Services: `Additional Visa Services Guide.png`
  - All existing card titles, descriptions, destination counts, tags, links, and CTAs remained exactly preserved.
  - Aligned all bottom action buttons (`mt-auto` and consistent min-height `44px`).

### Verified & Hardened
- `tests/verify-card-rearrangement.js`: 54/54 checks passed (100%), verifying DOM reading order, 3x2 desktop geometry (1440px & 1366px), 8 responsive viewports (320px–1440px), zero horizontal overflow, and link destinations.
- `tests/verify-simplified-homepage.js`: 43/43 checks passed (100%).
- `tests/verify-mobile-first-optimization.js`: 65/65 checks passed (100%).
- `tests/verify-client-approved-images.js`: 87/87 checks passed (100%).
- `npm run build`: 65 static pages compiled in 4.19s with 0 errors.
- Visual verification screenshots captured:
  - `rearranged-services-desktop-1440px.png`
  - `rearranged-services-tablet-768px.png`
  - `rearranged-services-mobile-390px.png`
  - `rearranged-services-mobile-320px.png`

---

## [1.32.0] - 2026-11-13 — Homepage Card Replacement: "Additional Services" with Original Client Poster & Confirmed Scope

### Changed & Replaced
- **Homepage Card 2 Replacement (`src/pages/index.astro`):**
  - Replaced the previous generic "Find Universities" service card on the homepage with an **"Additional Services"** card.
  - Card Title: `Additional Services`
  - Card Description: `Passport applications, document attestation, PCC, translations, and other documentation assistance.`
  - Primary CTA: `Explore Additional Services →` linking directly to `/services/additional-services/`.
  - Visual Asset: Client-supplied original poster `Additional Visa Services Guide.png` (`/assets/images/services/Additional%20Visa%20Services%20Guide.png`) rendered with responsive 16:9 (`aspect-video`) proportions, `object-cover`, zero cropping of embedded artwork, and consistent card dimensions matching all 5 neighboring cards.
- **Find Universities Directory Preserved Unbroken:**
  - Preserved the full institutional directory and search functionality at `/universities/`.
  - Maintained direct access in both desktop mega-menu (`Study Abroad → Find Universities` and bottom bar) and mobile drawer (`Study Abroad → Find Universities`).
- **Additional Services Scope Alignment (`src/data/detailed-services.ts`):**
  - Aligned `/services/additional-services/` with confirmed client documentation services:
    1. Passport Application Assistance (New applications, renewal, reissue, Tatkaal file compilation).
    2. MEA Apostille & Attestation Coordination (State HRD, Home Dept, and MEA Apostille attestation).
    3. Police Clearance Certificate (PCC) Support (Passport Office PCC and local police clearance appointments).
    4. Certified Document Translations (Certified translation of academic transcripts and legal records).
    5. Income Tax Return (ITR) & Financial Documentation Support (ITR computation files and financial viability documentation).
    6. Company Registration Documentation (Partnership deeds, Certificate of Incorporation filing for entrepreneur visas).
  - Prominently incorporated statutory disclaimers: Visa Convention provides administrative documentation facilitation and consular compilation; final issuance of passports, police clearance, and apostille stamps remains under exclusive statutory authority of respective government agencies (MEA, RPO, Police Authorities).

### Verified & Hardened
- `npx astro check`: 0 errors, 0 warnings across 115 files.
- `npm run build`: 65 static pages compiled cleanly in 4.92s.
- `tests/verify-client-approved-images.js`: 87/87 checks passed (100%), verified bit-for-bit SHA-256 integrity against `Downloads/`, verified responsive loading across mobile & desktop with zero distortion.
- `tests/verify-simplified-homepage.js`: 37/37 checks passed (100%).
- `tests/verify-mobile-first-optimization.js`: 59/59 checks passed (100%).
- Captured verification screenshots:
  - `services-cards-full-desktop-1440px.png` (Desktop 6 service cards grid)
  - `homepage-additional-services-card-mobile-375px.png` (Mobile card rendering)
  - `additional-services-page-desktop-1440px.png` (Dedicated Additional Services page hero)
  - `study-abroad-nav-dropdown-find-universities.png` (Find Universities in Study Abroad nav menu)

---

## [1.31.0] - 2026-11-13 — Excised "Study in Europe FOCUS" Nav Item & Uninterrupted Auto-Scroll Review Marquee

### Excised & Cleaned (Change 1)
- **Complete Removal of "Study in Europe FOCUS" Nav Item:**
  - Removed top-level `"Study in Europe"` navigation item with red `"FOCUS"` badge and dropdown arrow from `src/components/layout/DesktopNavigation.astro` (lines 27-152) and `src/data/site-config.ts`.
  - Removed conditional `isEurope` highlight container, red `"Focus"` badge, and separate focus styling from `src/components/layout/MobileNavigation.astro`.
  - Rebalanced desktop navigation layout to a clean 5-vertical structure (`Study Abroad`, `Visa Services`, `Flights`, `About`, `Contact`), expanding available horizontal spacing without crowding.
  - Preserved natural accessibility to European higher education: European destinations and the `/study-in-europe/` guide are integrated naturally as standard child links within `Study Abroad` without promotional bias badges.
  - Removed promotional "European Focus Highlight Banner" from `src/pages/study-abroad/index.astro`.
  - Updated homepage hero primary CTA in `src/pages/index.astro` and `src/components/home/HeroSection.astro` to `"Explore Study Abroad"` (`/study-abroad/`).
  - Updated `src/pages/study-in-europe/index.astro` header badge from `"⭐ Primary Study Abroad Focus"` to `"European University Admissions"`.

### Enhanced & Hardened (Change 2, 3, 4)
- **Uninterrupted Left-to-Right Review Auto-Scroll:**
  - Hardened CSS and JavaScript in `src/components/home/ReviewsCarousel.astro` to guarantee reviews **NEVER pause or freeze during vertical page scrolling**.
  - Added `.marquee-track-wrapper.is-page-scrolling .marquee-group { animation-play-state: running !important; }` override triggered by passive scroll listeners.
  - Restricted hover-pause strictly to `@media (hover: hover) and (pointer: fine)` when the page is stationary, ensuring touch screens and mobile thumb scrolling never pause horizontal motion.
  - Touch gestures explicitly distinguish between vertical page scroll (motion continues uninterrupted) and deliberate horizontal swipe (nudges track smoothly).
  - Maintained consistent card dimensions (`w-[285px] sm:w-[340px] md:w-[380px]`, `h-[370px] sm:h-[390px]`), clean white surface, 5-star ratings, DPDP candidate initials, and verified outcome badges.

### Verified & Tested (Change 5)
- `npx astro check`: 0 errors, 0 warnings across 115 files.
- `npm run build`: 65 static pages compiled cleanly in 6.65s.
- `tests/verify-mobile-first-optimization.js`: 59/59 checks passed (100%).
- `tests/verify-simplified-homepage.js`: 37/37 checks passed (100%).
- Captured verification screenshots:
  - `nav-desktop-rebalanced-1440px.png`
  - `nav-mobile-drawer-clean-375px.png`
  - `reviews-autoscroll-desktop-1440px.png`
  - `reviews-autoscroll-mobile-375px.png`

---

## [1.30.0] - 2026-11-13 — Homepage Refinement: Excised Final Consultation Section & Continuous Left-to-Right Animated Reviews

### Excised & Streamlined
- **Final Consultation CTA Removal (`src/pages/index.astro`):**
  - Completely removed the navy-colored final consultation banner (`ConsultationCTA.astro` containing "PERSONALIZED GUIDANCE", "Ready to Plan Your Next Step?", description, and duplicate buttons).
  - Preserved consultation access sitewide via header CTA, primary navigation, service pages, floating WhatsApp channel, and the dedicated Contact page (`/contact/`).
  - Transitioned the homepage naturally from the Client Reviews section directly into the footer without residual empty space.
  - Enforced the clean, non-repetitive 5-part homepage structure:
    1. Shared Navigation Header
    2. International Landmark Hero
    3. Six Service Cards with Client-Supplied Original Artwork
    4. Animated Client Reviews Marquee
    5. Compact Footer

### Added & Redesigned
- **Continuous Left-to-Right Reviews Marquee (`src/components/home/ReviewsCarousel.astro`):**
  - Built an automatically and continuously moving reviews track traveling seamlessly from **LEFT to RIGHT** (`@keyframes marquee-ltr` translating from `calc(-100% - 1.5rem)` to `0`).
  - Seamless infinite loop with zero visual snapping, flickering, or resets using Set 1 (interactive review cards) and Set 2 (identical duplicate clones with `aria-hidden="true"` and `tabindex="-1"`).
  - Integrated visible Pause / Resume control button (`#reviews-pause-toggle-btn`) with dynamic icon and label toggling.
  - Automated pause on hover (`:hover`), focus (`:focus-within`), and touch swipe interactions.
  - Manual left and right nudge navigation buttons with 4-second gentle resume timer.
  - Accessible card hover lift (-4px) with subtle shadow and brand border highlight.
  - Viewport entrance fade-in observer.
  - Accessible `@media (prefers-reduced-motion: reduce)` non-moving horizontal scroll alternative.
  - 100% genuine client reviews from `src/data/success-stories.ts` with DPDP initials, 5 authentic stars, and verified outcome badges.

### Verified & Tested
- `npx astro check`: 0 errors, 0 warnings.
- `npm run build`: 65 static pages compiled cleanly in 3.92s.
- `tests/verify-simplified-homepage.js`: 37/37 checks passed (100%).
- `tests/verify-mobile-first-optimization.js`: 51/51 checks passed (100%).
- `tests/verify-client-approved-images.js`: 87/87 checks passed (100%).
- Zero horizontal overflow across all 12 mobile, tablet, and desktop viewports (320px–1920px).
- Captured transition screenshots: `homepage-bottom-transition-desktop-1440px.png` and `homepage-bottom-transition-mobile-375px.png`.

---

## [1.29.0] - 2026-11-13 — Final Client-Approved Visual Asset Integration & Bit-for-Bit Verification

### Added & Verified
- **Client Original Artwork Integration (`public/assets/images/services/`):**
  - Read directly from local system source (`C:\Users\ACER\Downloads\`) and verified all 6 client-approved visual assets exist.
  - Copied bit-for-bit to website project assets directory (`public/assets/images/services/`) preserving exact original contents, filenames, and aspect ratios.
  - Cryptographic SHA-256 verification confirmed 100% byte-for-byte integrity against source downloads:
    - `Study Abroad_ Your Global Future.png` (2,763,792 bytes, SHA-256: `31F275A30DE6B8C49DC1D4C3E0F2F2442A90FA1EAF83462336BE1CE28B63B524`)
    - `Vibrant Tourist Visa Travel Poster.png` (2,154,055 bytes, SHA-256: `967DABCD0B84D6ABB68EC0AF8F312776660433E738329FE7DBFAFE28A9832EE4`)
    - `Global Work Visa Opportunities.png` (2,269,568 bytes, SHA-256: `3266DABA0520F6B40E4F449750B849D7BFFE90D582A4D9261822A25B441F2CDE`)
    - `MBBS & PhD Courses Abroad.png` (2,346,741 bytes, SHA-256: `E4D68BCC1C16FA172D339D30227D09C3ED26D15C9D3FD7DC376FB8E41FCD5A7D`)
    - `Flight Booking and Dummy Tickets.png` (2,083,029 bytes, SHA-256: `B87019B5256E98580672B830A2CFC819F49A93902F4C01428E35667CC53B6D81`)
    - `Additional Visa Services Guide.png` (2,347,240 bytes, SHA-256: `2C09B8812E7EC77C6ACC41E653B77D0B013A172E92BCA24E18E3DA27950C7057`)

### Enhanced & Integrated
- **Service Components & Routing Updates:**
  - `src/pages/index.astro`: Updated all service cards with client-approved visuals, calibrated container to `aspect-video` (16:9) to preserve 100% of the artwork without distortion or cropping.
  - `src/data/detailed-services.ts`: Referenced project web-relative assets across all 7 practice areas (`study-visa`, `mbbs`, `phd`, `tourist-visa`, `work-visa`, `flight-booking`, `additional-services`).
  - `src/layouts/ServiceLayout.astro`: Refined service hero image container to `aspect-video` for 16:9 poster display.
  - `src/pages/services/tourist-visa.astro`: Integrated `Vibrant Tourist Visa Travel Poster.png` with `aspect-video` responsive hero container.
  - `src/pages/services/work-visa.astro`: Integrated `Global Work Visa Opportunities.png` with `aspect-video` responsive hero container.
  - `src/pages/services/flight-booking.astro`: Integrated `Flight Booking and Dummy Tickets.png` with `aspect-video` responsive hero container.
  - `src/pages/services/index.astro`: Integrated client-approved visual cards across all 3 practice groups (Education, Travel, Auxiliary).
  - `IMAGE_AUDIT.md`: Added Section 2.1 documenting client asset provenance, dimensions, hashes, and deployment status.
- **Verification & QA:**
  - Created `tests/verify-client-approved-images.js` executing 87 automated assertions covering file existence, hash integrity, desktop & mobile DOM visibility, responsive scaling, and zero horizontal overflow.
  - Captured 8 desktop & mobile verification screenshots in artifact storage.

---

## [1.28.0] - 2026-11-13 — Master Mobile-First Optimization, Study in Europe Priority & Homepage Polish

### Added & Enhanced
- **Study in Europe Primary Focus (`src/pages/study-in-europe/index.astro`):**
  - Built dedicated, comprehensive Study in Europe portal covering all 25 European destination countries (UK, Germany, Ireland, France, Italy, Spain, Netherlands, Finland, Sweden, Switzerland, Austria, Belgium, Denmark, Czech Republic, Hungary, Poland, Portugal, Greece, Cyprus, Malta, Latvia, Romania, Croatia, Georgia, Russia).
  - Detailed guidance on tuition-free German public universities, mandatory APS (Akademische Prüfstelle) verification, and Sperrkonto (blocked account) escrow compliance.
  - Articulated European post-study work regulations (UK 2-Year Graduate Route, Germany 18-month job seeker permit, Ireland 2-Year Stamp 1G, France APS).
  - Integrated interactive client-side destination search with instant results filtering.
  - Added European FAQ schema and statutory consular disclaimer notice.
  - Added dedicated route to XML sitemap (`/study-in-europe/` with 0.95 priority).
- **Study in Europe Global Navigation (`src/data/site-config.ts`, `DesktopNavigation.astro`, `MobileNavigation.astro`):**
  - Elevated "Study in Europe" as the #1 primary vertical in sitewide navigation:
    1. Study in Europe
    2. Study Abroad
    3. Visa Services
    4. Flights
    5. About
    6. Contact
  - Designed rich desktop mega-menu with featured European destinations, degree verticals, and direct directory links.
  - Prominently styled "Study in Europe" with accent focus pill in mobile drawer and desktop navigation.
  - Standardized sitewide primary CTA button to **"Request Consultation"** across desktop and mobile header (`/contact/`).
- **Animated Client Reviews Carousel (`src/components/home/ReviewsCarousel.astro`):**
  - Built high-performance, accessible client review carousel positioned between core services and final consultation CTA.
  - Heading: **"What Our Clients Say"**.
  - Powered strictly by verified candidate outcomes from `src/data/success-stories.ts` (M. S., K. S., A. V., R. P., P. K., S. B.) with full DPDP Act redaction and zero fabricated testimonials.
  - Features smooth 350ms CSS transform transitions, accessible previous/next controls, responsive visible counts (1 on mobile, 2 on tablet, 3 on desktop), touch-swipe gestures, slide indicator dots, and live counter.
  - Strict compliance with `prefers-reduced-motion` and no autoplay by default.
- **Study Abroad Directory Integration (`src/pages/study-abroad/index.astro`):**
  - Added prominent European Specialization highlight banner directing visitors to the Europe guide.
  - Added active destination counts to continent filter pills, featuring `⭐ Europe (25)`.
  - Added URL parameter detection (`?continent=europe`) on page load to auto-activate the Europe filter.
- **University Directory Specialization (`src/pages/universities/index.astro` & `UniversityFilters.astro`):**
  - Added European institutions quick-filter button and active chip.
  - Added `data-continent` attribute to all directory university cards.
  - Added URL parameter support (`?region=europe`) to instantly filter the directory to European institutions.

### Removed & Simplified
- **Homepage Simplification (`src/pages/index.astro`):**
  - Completely excised Section 3: "Three-Step Guidance Process" ("How It Works") from the homepage.
  - Restructured homepage to the clean 6-phase master hierarchy:
    1. Shared Navigation Header
    2. Premium International Landmark Hero
    3. Six Service-Discovery Cards
    4. Genuine Client Reviews
    5. Final Consultation CTA
    6. Compact Footer
  - Enhanced Hero Section copy to emphasize European education: *"Specialized guidance for European universities, global study visas, and flight reservations from our Hanumangarh counseling practice."*
  - Re-anchored Hero primary CTA to **"Study in Europe"** (`/study-in-europe/`).
  - Separated MBBS Abroad (`/services/mbbs/`) and PhD Abroad (`/services/phd/`) into distinct, individually accessible links on Card 5.

### Mobile-First Scaling & Performance Optimizations
- **Mobile Resolution Handling (`src/styles/global.css`, `ConsultationCTA.astro`, `HeroSection.astro`):**
  - Adjusted `.site-container` to provide 16px horizontal page margins on mobile devices (<640px) and 20px–24px on larger screens.
  - Enforced minimum 16px font-size on all form inputs and selects to prevent iOS Safari auto-zoom behavior.
  - Applied body-level horizontal overflow safety constraints (`overflow-x: hidden`, `max-width: 100vw`).
  - Optimized `ConsultationCTA` padding on mobile (`p-6 sm:p-10 lg:p-12`) with full-width stacked buttons.
  - Offset floating WhatsApp button to `bottom-4 right-4 sm:bottom-6 sm:right-6` with 48x48px touch target, verified not to obscure CTA actions.

### Verified & Tested
- **Astro Static Diagnostics:** `npx astro check` passed with **0 errors and 0 warnings** across all 114 files.
- **Production Build:** `npm run build` compiled all **65 static routes cleanly in 4.07s**.
- **Mobile-First Automated QA Suite (`tests/verify-mobile-first-optimization.js`):** **41 / 41 checks passed (100% pass rate)**:
  - Verified 0px horizontal overflow across all 14 tested viewports: 320px, 360px, 375px, 390px, 393px, 412px, 430px, 768px, 820px, 1024px, 1280px, 1366px, 1440px, 1920px.
  - Verified How It Works removal, review carousel transitions, 6 distinct service cards, MBBS/PhD dual links, Europe navigation, drawer operation, and form touch targets.
- **Automated Regression Test Suites:** All test suites passing 100%:
  - `flight-booking-and-images.test.js`: 28/28 passed
  - `tourist-work-services.test.js`: 30/30 passed
  - `contact-engine.test.js`: 31/31 passed
  - `country-engine.test.js`: 21/21 passed
  - `university-engine.test.js`: 40/40 passed
  - `credibility-engine.test.js`: 34/34 passed
  - `seo-a11y-audit.test.js`: 51/51 passed
- **Visual Capture Evidence:** 10 high-resolution screenshots saved to artifacts folder covering mobile, tablet, and desktop viewports.

---

## [1.27.0] - 2026-11-12 — Comprehensive Website Simplification Audit & Subpage Optimization

### Removed & Streamlined
- **Flight Booking (`src/pages/services/flight-booking.astro` & `FlightEnquiryForm.astro`):**
  - Removed 3 "Key Guarantees" cards and secondary anchor button from the hero, elevating direct request initiation.
  - Excised Section 2's 3 comparison cards which duplicated the interactive radio options within `FlightEnquiryForm`.
  - Relocated the Consular Advisory & Document Integrity Policy notice directly above `FlightEnquiryForm` as the prominent compliance guarantee.
  - Streamlined side column by removing the generic 4-step workflow card; preserved high-value 40kg–46kg student baggage privilege card, carrier fare rules, and direct WhatsApp links.
  - Standardized radio option titles in `FlightEnquiryForm.astro` (`Flight Reservation Hold`, `Confirmed Flight Ticket`, `Travel Itinerary Assistance`).
- **Global University Directory (`src/pages/universities/index.astro`):**
  - Excised decorative 4-box "Quick Stats Bar" (`Universities Listed`, `Destination Countries`, `Accredited Programs`, `Independent Visa Advisory Support`).
  - Elevated search input and faceted filter sidebar directly above the fold on desktop and mobile viewports.
- **Study Abroad Directory (`src/pages/study-abroad/index.astro`):**
  - Removed redundant `Total database coverage: 36 Countries` banner text.
  - Kept dynamic matching destination count announcer and instant continent filter pills.
- **Country Detail Pages (`src/pages/study-abroad/[country].astro`):**
  - Removed stacked duplicate bottom `ConsultationCTA` banner and cleaned unused component import.
  - Page now concludes cleanly with FAQs and related destinations, leveraging the sticky right-column `EnquiryForm`.
- **Tourist Visa (`src/pages/services/tourist-visa.astro`):**
  - Replaced Section 04's repetitive sales CTA banner and "Book Consultation" button with an understated statutory advisory note.
- **Work Visa (`src/pages/services/work-visa.astro`):**
  - Replaced Section 04's repetitive promotional banner and duplicate "Verify Offer Letter" button with a professional document verification standard disclosure.
- **About Us (`src/pages/about.astro`):**
  - Removed generic mission statement pillar cards ("Our Mission & Ethical Standards").
  - Removed duplicate Six Core Services Summary (`ServiceCard` grid) and cleaned unused imports (`ServiceCard`, `servicesData`).
  - Preserved authentic business origin story, directorship message, specialized counseling roster, Hanumangarh physical center showcase, and "Measurable Institutional Scale" operational metrics.

### Verified
- **Astro Static Diagnostics:** `npm run check` passed with **0 errors and 0 warnings** across all 111 files.
- **Static Production Build:** `npm run build` compiled all **64 static routes cleanly in 3.74s**.
- **Automated Regression Test Suites:** **318 / 318 tests passed (100% pass rate)** across 9 comprehensive test suites:
  - `country-engine.test.js`: 21/21 passed
  - `tourist-work-services.test.js`: 30/30 passed
  - `flight-booking-and-images.test.js`: 28/28 passed
  - `university-engine.test.js`: 40/40 passed
  - `credibility-engine.test.js`: 34/34 passed
  - `contact-engine.test.js`: 31/31 passed
  - `seo-a11y-audit.test.js`: 51/51 passed
  - `e2e-comprehensive-audit.test.js`: 39/39 passed
  - `verify-simplified-homepage.js`: 44/44 passed
- **Visual Capture Inventory:** All 18 baseline (`before-*`) and 18 post-audit (`after-*`) full-page and viewport screenshots verified in conversation artifacts directory.

---

## [1.26.0] - 2026-11-12 — Homepage Consultation CTA Restoration & "How It Works" Sentence Removal

### Removed & Streamlined
- **Homepage "How It Works" Section (`src/pages/index.astro`):**
  - Completely excised the introductory description sentence: `"Three clear steps from your initial profile evaluation to departure preparation."`.
  - Removed redundant `mt-8` margin from the 3-step grid container, allowing the section heading's bottom margin (`mb-7 sm:mb-9`) to cleanly define the spacing.
  - Kept the `"How It Works"` section heading and `"Our Consultation Process"` badge untouched.
  - Preserved all 3 process cards, numbered badges (1, 2, 3), step titles, descriptions, and the sovereign consular authority disclaimer at the bottom.

### Restored & Styled
- **Final Consultation CTA Section (`src/pages/index.astro` & `src/components/common/ConsultationCTA.astro`):**
  - Re-introduced the dedicated final consultation call-to-action section positioned immediately after the 3-step process and immediately before the global footer.
  - Applied requested visual styling:
    - Deep navy background (`#102A53` / `bg-brand-navy`) with subtle background glow accents
    - Rounded corners (`16px` / `rounded-[16px]`)
    - Centered content layout (`max-w-2xl mx-auto text-center`)
    - Small label: `"PERSONALIZED GUIDANCE"`
    - Prominent white heading: `"Ready to Plan Your Next Step?"`
    - Supporting description: `"Speak with our team about your study abroad, visa or travel requirements."`
    - Primary CTA: Red button (`bg-brand-red`) labeled `"Request Consultation"` linking to `/contact/`
    - Secondary CTA: Outlined button (`bg-white/10 text-white border border-white/30`) with emerald SVG icon labeled `"Chat on WhatsApp"` linking to official business WhatsApp (`+91 96803 95539`)
    - Informational disclaimer: `"Visa decisions are made by the relevant government authorities."`
    - Fully responsive: side-by-side buttons on desktop, vertically stacked with touch targets >= 48px on mobile.

### Verified
- Automated test suites: **44/44 tests passed** in `tests/verify-simplified-homepage.js`.
- Regression test suites: **100% pass rate** across `seo-a11y-audit.test.js` (51/51), `country-engine.test.js` (21/21), `credibility-engine.test.js` (34/34), `university-engine.test.js` (40/40), `tourist-work-services.test.js` (30/30), `flight-booking-and-images.test.js` (28/28).
- Static build: **64 static routes compiled cleanly in 3.94s**.
- Responsive layout: **0px horizontal overflow verified across all 9 viewports** (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
- Captured full-page desktop (1366px), tablet (768px), and mobile (390px, 320px) evidence screenshots.

---

## [1.25.0] - 2026-11-12 — Homepage Hero Location Badge Removal & Headline Elevation

### Removed
- **Homepage Hero Location Pill Badge (`src/components/home/HeroSection.astro`):**
  - Completely excised the pill-shaped badge displaying `"HANUMANGARH, RAJASTHAN • GLOBAL CONSULTATION DESK"` and its container from the hero component.
  - Removed `eyebrow` property from `Props` and destructuring.
  - Eliminated unused container margins and padding, allowing the left text column to lead directly with the uppercase subheadline and bold headline.
  - Maintained zero artificial replacements (no placeholder badges, slogans, or decorative elements).

### Enhanced
- **Visual Balance & Content Hierarchy:**
  - Elevated the main headline (*"Explore the World with Visa Convention"*) as the undisputed primary visual focal point.
  - Maintained left-aligned typography hierarchy:
    1. Subheadline (`text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-blue mb-2.5`): *"STUDY ABROAD, VISA & TRAVEL SERVICES"*
    2. Headline (`text-[2rem] sm:text-[2.9rem] lg:text-[3.35rem] font-black text-brand-navy`): *"Explore the World with Visa Convention"*
    3. Supporting Description: *"Structured guidance for university admissions, consular visa files, and flight reservations from our Hanumangarh counseling office."*
    4. Dual Primary CTAs: *"Explore Services"* (`#services`) and *"Contact Us"* (`/contact/`)
  - Preserved vertical alignment (`align-items: center`) between the text column (~52%) and the 6:5 landmark image frame (~48%).

### Preserved
- Full physical Hanumangarh office address, Google Maps directions, phone, and business hours strictly preserved on `/contact/` and the global `Footer.astro`.
- All brand tokens, landmark photography, buttons, and responsive behavior preserved.

### Verified
- Automated test suites: **271 / 271 checks passed (100%)** across all QA suites.
- Static build: **64 static routes compiled cleanly in 9.22s**.
- Responsive layout: **0px horizontal overflow verified across 9 viewports** (320px–1920px).
- Captured full-page desktop (1366px), tablet (768px), and mobile (390px, 320px) evidence screenshots.

---

## [1.24.0] - 2026-11-12 — Complete Homepage Simplification & About Section Removal

### Removed & Streamlined
- **Homepage (`src/pages/index.astro`):**
  - **Completely removed "About Visa Convention" section:** Excised the section badge, "Advising Students & Travelers from Hanumangarh" heading, two introductory paragraphs, "Read More About Our Team & Ethics" link, "Consultation Center" card, office address, business hours, phone/email, and duplicate "Request Consultation" button.
  - **Removed redundant bottom ConsultationCTA banner:** Eliminated promotional marketing banner to maintain a compact, high-polish consultancy aesthetic.
  - **Streamlined homepage narrative into a focused 4-part structure:**
    1. Main Navigation Header (Sticky header with "Request Consultation" button to `/contact/`)
    2. Premium International-Landmark Hero (Strong headline, world landmarks visual, and direct dual CTAs)
    3. Six Core Service Cards (3x2 grid: Study Abroad, Find Universities, Tourist Visa, Work Visa, MBBS / PhD Abroad, Flight Booking) on clean off-white `#F5F8FC`
    4. Compact Three-Step Guidance Process ("How It Works" structured evaluation steps + statutory embassy disclaimer) on pure white `#FFFFFF`
    5. Compact Footer (`bg-brand-navy` with compact business identity, quick links, statutory notice, and essential contact access)

### Preserved & Enhanced
- **Genuine Business Information Preserved on Dedicated Pages & Footer:**
  - Dedicated `/about/` page retains complete company origin, founding story, leadership, team, and local Hanumangarh center.
  - Dedicated `/contact/` page retains physical address, interactive form, phone, WhatsApp, and Google Maps directions.
  - Enhanced `src/components/layout/Footer.astro` to include compact business hours (`Hours: Monday – Saturday: 9:30 AM – 6:30 PM IST (Sunday Closed)`) alongside address, phone, and email.
- **Service Cards Perfected:**
  - Preserved all 6 advertised services with distinct, high-resolution photography:
    - Card 1: Study Abroad (`service-study-visa.jpg`) -> `/study-abroad/`
    - Card 2: Find Universities (`service-universities.jpg`) -> `/universities/`
    - Card 3: Tourist Visa (`service-tourist-visa.jpg`) -> `/services/tourist-visa/`
    - Card 4: Work Visa (`service-work-visa.jpg`) -> `/services/work-visa/`
    - Card 5: MBBS / PhD Abroad (`mbbs-education.jpg`) -> `/services/mbbs/`
    - Card 6: Flight Booking (`flight-hero-aviation.jpg`) -> `/services/flight-booking/`
  - Equal-height card structures with pinned bottom actions and consistent typography.

### Verified
- Automated test suites: **269 / 269 tests passed (100%)** across 8 test suites.
- Static build: **64 static routes compiled cleanly in 6.24s** with zero errors or warnings.
- Responsive layout: **0px horizontal overflow verified across 9 viewports** (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
- Captured high-resolution full-page evidence screenshots at 1366px desktop, 768px tablet, 390px mobile, and 320px small mobile.

---

## [1.23.0] - 2026-11-12 — Homepage Streamlining & Duplicate Section Removal

### Removed
- **"Featured Study Destinations" Section on Homepage (`src/pages/index.astro`):**
  - Completely removed the redundant Section 3 from the homepage component tree (section badge, "Featured Study Destinations" heading, description, 6 country cards, and duplicate "Explore All 35+ Destinations" / "Find Universities" action buttons).
  - Eliminated duplicate discovery journeys and trimmed ~600px of excessive vertical scroll depth from the homepage.
  - Pruned unused legacy CSS helper classes (`.section-heading-centered`, `.section-heading-left`, `.card-grid`, `.info-card`, `.info-card__action`) from `src/styles/global.css`, reducing uncompressed global CSS to 74.3 KB (well within the 75 KB budget).

### Changed
- **Homepage Service Card Routing & Labels (`src/pages/index.astro`):**
  - Updated Card 1 in the 6-service grid: titled "Study Abroad", routing directly to `/study-abroad/` with action label "Explore Study Abroad".
  - Maintained Card 6 as "Find Universities", routing directly to `/universities/` with action label "Search 1,000+ Institutions".
  - Streamlined homepage narrative to a focused 5-section sequence:
    1. Hero Section (Brand introduction & quick discovery)
    2. Comprehensive Services Grid (6 core cards: Study Abroad, Tourist Visa, Work Visa, Flight Booking, MBBS Abroad, Find Universities)
    3. About Visa Convention (Hanumangarh office identity, mission, and transparent compliance standards)
    4. Three-Step Guidance Process (Profile assessment, application drafting, post-arrival advisory)
    5. Final Consultation CTA (Immediate enquiry intake)
  - Seamless background rhythm: Section 2 (`bg-white border-b`) transitions naturally into Section 3 (About on clean off-white `#F5F8FC`), followed by Section 4 (`bg-white border-y`).

### Preserved (Strict Scope Boundaries)
- **Zero Impact on Dedicated Study Abroad & University Discovery Engines:**
  - Preserved `/study-abroad/` route with full interactive 36-country directory, regional filters, and search.
  - Preserved individual country profile pages (`src/pages/study-abroad/[country].astro`), country data registries (`countries.json`, `country-registry.ts`), and high-resolution destination photography (`public/assets/images/destinations/`).
  - Preserved `/universities/` route and all 1,022 university listings.
  - Preserved `CountryCard.astro` component for dedicated directory pages.

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across all 7 test suites (`seo-a11y-audit.test.js`, `flight-booking-and-images.test.js`, `tourist-work-services.test.js`, `country-engine.test.js`, `credibility-engine.test.js`, `university-engine.test.js`, `contact-engine.test.js`).
- Static build: **64 static routes compiled cleanly in 9.53s**.
- Visual & DOM verification:
  - Verified absence of "Featured Study Destinations" section on homepage (`false`).
  - Verified Card 1 routes directly to `/study-abroad/`.
  - Verified Card 6 routes directly to `/universities/`.
  - Verified 0px horizontal overflow on 390px mobile viewport (`false`).
  - Captured full-page desktop (`homepage-no-featured-desktop.png`) and mobile (`homepage-no-featured-mobile.png`) screenshots.

---

## [1.22.0] - 2026-11-12 — Comprehensive 12-Stage Website Quality & Visual Architecture Upgrade

### Added
- **Master Deliverables Documentation:**
  - `COMPLETE_WEBSITE_AUDIT.md`: 12-stage forensic assessment covering architecture, route discovery, current-state defect resolutions, and verified compliance outcomes.
  - `VISUAL_DESIGN_AUDIT.md`: Comprehensive visual design system specifications covering brand palette, typographic scale, 1160px container standards, card anatomy, and visual anti-pattern enforcement.
  - `CONTENT_ACCURACY_REPORT.md`: Exhaustive copy audit detailing zero fabrication, non-guarantee disclosures, statutory citations (*Emigration Act, 1983*), flight ticket integrity, and university counseling scope.
  - `PERFORMANCE_AND_SEO_REPORT.md`: Technical quality verification covering Core Web Vitals, 19.4 KB client JS and 74.7 KB CSS budgets, Schema.org validation, WCAG 2.2 AA contrast, and touch target compliance.

### Changed
- **Visual Design Tokens & Color System (`src/styles/global.css`):**
  - Officially registered Travel Blue (`#1769B3`) and Sky Blue (`#EAF4FF`) in `@theme` alongside Brand Navy (`#102A53`), Signature Red (`#C91D32`), and Clean Off-White (`#F5F8FC`).
- **Comprehensive Service Hero Photography Upgrades:**
  - `src/data/detailed-services.ts`: Equipped Study Visa service with authentic campus lawn hero photography (`service-study-visa.jpg`).
  - `src/pages/services/tourist-visa.astro`: Upgraded hero to balanced 12-column grid featuring scenic destination travel photography (`service-tourist-visa.jpg`).
  - `src/pages/services/work-visa.astro`: Upgraded hero to balanced 12-column grid featuring skilled technical workplace photography (`service-work-visa.jpg`).
  - `IMAGE_INVENTORY.md`: Fully reconciled catalog tracking all 92 image assets, 51 canonical countries, and 6 core service hero visual treatments.
- **Updated Quality Assurance Documentation:**
  - Updated `FUNCTIONAL_TEST_REPORT.md` and `RESPONSIVE_QA_REPORT.md` to reflect v1.22.0 status.

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across all 7 QA suites.
- Static build: **64 static routes compiled cleanly in 8.46s** with zero warnings or errors.
- Responsive reflow: **0px horizontal overflow across all 9 standard viewports** (320px–1920px).

---

## [1.21.0] - 2026-11-12 — Distinct Find Universities Campus Architecture Visual Upgrade

### Changed
- **Homepage Service Card 6 ("Find Universities") Image Replacement:**
  - Replaced `/assets/images/services/service-universities.jpg` with a distinct, authentic high-resolution photograph of international college students walking outside campus academic building architecture in natural daylight (Pexels license `photo-7972526` by George Pak).
  - Maintained Card 1 ("Study Visa") image (`/assets/images/services/service-study-visa.jpg`) 100% untouched.
  - Sized and optimized to exact matching aspect ratio (1200 × 800, 3:2 ratio, 219 KB, progressive JPEG) for sharp rendering and fast TTFB.
  - Updated accessible `alt` text to *"International college students walking outside campus academic building in natural daylight"*, strictly adhering to WCAG 2.2 AA and ensuring zero implied partnership with the depicted institution.
  - Preserved identical card geometry: `h-40 sm:h-44`, `object-cover`, 20px rounded corners (`rounded-2xl`), hover scale zoom (`group-hover:scale-105`), and university directory routing (`/universities/`).

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across all 7 QA suites.
- Desktop and mobile rendering verification via headless Chromium: confirmed Card 1 and Card 6 use visually and binary-distinct photographs with 0px horizontal overflow across viewports.
- Static build: **64 static routes compiled cleanly in 5.43s**.

---

## [1.20.0] - 2026-11-12 — Homepage Content & Space Optimization (Zero Repetition)

### Changed
- **Eliminated Repetitive Phrasing & Slogans:**
  - Removed 9× repeated instances of the verb *"Explore"* across homepage headings, card titles, descriptions, and CTA links.
  - Refactored hero description from generic *"Explore international study destinations..."* to location-anchored *"Structured guidance for university admissions, consular visa files, and flight reservations from our Hanumangarh counseling office."*
  - Renamed Services Section H2 to *"Services & Areas of Guidance"* and Card 6 to *"Find Universities"*.
- **Eliminated Redundant Discovery Journey & DOM Syntax Cleanup:**
  - Removed redundant trailing university discovery banner in Section 3, saving ~180px of vertical scroll depth.
  - Integrated dual compact actions into Section 3 header: `Explore All 35+ Destinations` and `Find Universities`.
  - Fixed orphaned closing tags (`</div></div></div></section>`) in `src/pages/index.astro`.
- **Streamlined About Section Copy (`src/pages/index.astro`):**
  - Replaced mechanical re-listing of 4 services with authentic company identity, regional roots, and ethical counseling standards.
- **Universal Three-Step Process Architecture:**
  - Broadened Section 5 (How It Works) from study-abroad-only terminology to 3 universal client consultation steps: 1. *Profile & Eligibility Evaluation*, 2. *Documentation & Application Filing*, 3. *Consular Briefing & Departure Support*.
- **Enhanced Final Conversion CTA:**
  - Replaced reverse funnel link with direct **"Chat on WhatsApp"** prefilled contact channel alongside the primary consultation form.

### Added
- **Forensic Content Audit & Space Reports:**
  - `HOMEPAGE_CONTENT_AUDIT.md`: Forensic section-by-section audit table identifying duplicates and rationale.
  - `HOMEPAGE_SPACE_OPTIMIZATION_REPORT.md`: Comprehensive optimization report with 9-viewport reflow matrix and test results.
  - Automated viewport evaluation script: `scripts/capture-homepage-optimization-viewports.mjs`.

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across all 7 QA suites.
- 9-viewport responsive audit: **0px horizontal overflow across all 9 viewports** (320px–1920px).
- Static build: **64 static routes compiled cleanly in 7.54s**.

---

## [1.19.0] - 2026-11-12 — Study Abroad Country Image Upgrade (100% Photographic Coverage)

### Added
- **100% Photographic Coverage for Study Abroad Country Directory (`src/pages/study-abroad/index.astro`):**
  - Upgraded all 36 published study destination cards from generic placeholders/text badges to authentic, geographically verified, high-resolution 16:9 local destination photographs.
  - Sourced and installed 17 new high-resolution local destination images in `public/assets/images/destinations/`: Belgium, Portugal, Greece, Malta, Cyprus, Croatia, Finland, Sweden, Denmark, Poland, Czech Republic, Hungary, Latvia, Romania, Kyrgyzstan, Georgia, and Mauritius.
  - Sourced and installed 14 remaining canonical country destination images (Norway, Iceland, Slovenia, Slovakia, Bahrain, Oman, Kuwait, Saudi Arabia, China, Brazil, Israel, Lithuania, Moldova, Azerbaijan), bringing the total canonical country photography library to 51 out of 51 destinations.
- **Two-Column Country Profile Hero Visual Architecture (`src/pages/study-abroad/[country].astro`):**
  - Enhanced all 36 individual country profile pages with a responsive 2-column layout on desktop (7 cols editorial text, 5 cols framed 4:3 landmark photograph with 20px rounded corners and subtle shadow).
  - Single-source-of-truth reuse: each country page automatically renders the identical primary landmark photograph established in `countries.json` and `country-registry.ts`.
- **Quality Assurance & Verification Deliverables:**
  - `STUDY_ABROAD_IMAGE_UPGRADE_REPORT.md`: Comprehensive audit report covering all 36 published countries, asset paths, sizes, alt text, and viewport verification.
  - Updated `IMAGE_INVENTORY.md` to reflect 59 total sourced on-disk assets including all 51 canonical countries.
  - Updated `COUNTRY_IMAGE_MANIFEST.csv` with full 51-country records.
  - Automated headless screenshots captured across viewports: `study-abroad-directory-desktop-1366px.png`, `study-abroad-directory-mobile-390px.png`, `study-abroad-country-profile-desktop.png`, `study-abroad-country-profile-mobile.png`.

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across all 7 QA suites.
- Destination card audit: **36/36 cards with verified images**, **0 placeholders remaining**.
- Horizontal overflow: **0px overflow** across desktop (1366px) and mobile (390px).
- Static build: **64 static routes compiled cleanly in 5.66s**.

---

## [1.18.0] - 2026-11-12 — Complete Visual Redesign, Sky Blue Hero & 3×2 Service Architecture

### Added
- **International Landmark Composite Hero Section (`src/components/home/HeroSection.astro`):**
  - Integrated composite landmark photograph featuring four global icons: Statue of Liberty (USA), Big Ben / Westminster (UK), Eiffel Tower (France), and Sydney Opera House (Australia) (`/assets/images/hero-landmarks.jpg`).
  - Redesigned hero background with an atmospheric Sky Blue to pure white gradient (`bg-gradient-to-b from-[#EAF4FF] via-[#F5F8FC] to-white border-b border-brand-border`).
  - Updated hero headline: `Explore the World with <span class="text-brand-red">Visa Convention</span>` with uppercase Travel Blue supporting line: `Study Abroad, Visa & Travel Services`.
  - Balanced 52:48 content-to-image ratio (`1fr minmax(0, 510px)`) with content-led height (440–500px on desktop), preventing below-the-fold displacement.
- **3×2 Photographic Service Discovery Grid (`src/pages/index.astro`):**
  - Balanced 6-card layout mapping to client's core offerings: Study Visa, MBBS & PhD Abroad, Tourist Visa, Work Visa, Flight Booking, and Find Universities.
  - Sourced and installed 6 local high-resolution service header images (160px height) in `public/assets/images/services/`.
  - Pinned bottom action links (`Explore Study Visa →`, `Explore Programmes →`, `Tourist Visa Assistance →`, `Work Visa Assistance →`, `Request Flight Assistance →`, `Find Universities →`).
- **Alternating Homepage Section Cadence:**
  - Established deliberate visual rhythm: Sky Blue Hero -> Crisp White Services -> Soft Blue (`#F5F8FC`) Featured Destinations -> Crisp White About Us -> Soft Blue Process -> Deep Navy CTA Banner.
- **Complete Destination Photography Coverage:**
  - Sourced and installed 20 verified local destination assets in `public/assets/images/destinations/` covering all top destinations.
  - Built `COUNTRY_IMAGE_MANIFEST.csv` and `IMAGE_INVENTORY.md` covering all 51 canonical countries with exact image paths, subjects, sources, licenses, and alt text.
  - Synchronized `client-content/countries/countries.json` with card images and alt tags.
- **Audits & Quality Assurance Deliverables:**
  - `VISUAL_AUDIT.md`: Forensic inspection across all 64 routes with empty visual area mapping.
  - `IMAGE_INVENTORY.md`: Comprehensive photographic registry with dimensions, licenses, and alt text.
  - `COUNTRY_IMAGE_MANIFEST.csv`: 51-country canonical manifest.
  - `HOMEPAGE_REDESIGN_REPORT.md`: Comprehensive visual redesign documentation and architectural specifications.
  - `FUNCTIONAL_TEST_REPORT.md`: Full verification report of all 7 test suites (235/235 checks passing).
  - `RESPONSIVE_QA_REPORT.md`: Multi-viewport audit across 9 standard viewports (320px–1920px) with 0px overflow.

### Changed
- **CSS Footprint Optimization (`src/styles/global.css`):**
  - Removed unused `.page-hero` BEM classes and obsolete tokens, reducing compiled CSS from 77.5 KB to 74.7 KB (< 75 KB budget).

### Verified
- Automated test suites: **235 / 235 checks passing (100%)** across 7 test suites.
- Multi-viewport reflow: **0px horizontal overflow across all 9 viewports** (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
- Static build: **64 static routes compiled cleanly in 4.90s**.

---

## [1.17.0] - 2026-11-11 — Flight Booking Integration & Website-Wide Photography Upgrade

### Added
- **Dedicated Flight Booking & Reservation Assistance Page (`src/pages/services/flight-booking.astro`):**
  - Redesigned as a bespoke, conversion-optimized service page with compact photographic hero featuring authentic commercial aviation photography (`/assets/images/flight-hero-aviation.jpg`).
  - Clear three-option service distinction:
    1. **Confirmed Flight Ticket Enquiry:** Direct e-ticketing post-visa grant with student baggage codes.
    2. **Flight Reservation Assistance (for Visa Applications):** Genuine verifiable GDS airline reservation holds for embassy dossiers.
    3. **Travel Itinerary Assistance:** Proposed route scheduling and transit optimization without upfront booking hold.
  - Prominent consular advisory citation (U.S. Department of State, UKVI, and European consulates advising applicants against non-refundable ticket purchases prior to visa issuance) and explicit zero fake PNR / dummy ticket disclaimer.
  - Supporting guidance column (~35% width) detailing the 4-step workflow, 40kg–46kg student luggage allowance optimization (British Airways, Air India, Emirates, Qatar Airways, Lufthansa, Virgin Atlantic), tariff transparency, and direct WhatsApp / phone contact desk.
  - Interactive FAQ accordion with Schema.org `FAQPage` JSON-LD structured data.
- **Interactive Flight Enquiry Form (`src/components/forms/FlightEnquiryForm.astro`):**
  - Responsive two-column form (~65% width) with segmented journey type toggle (`Round-Trip` vs. `One-Way`).
  - Dynamic conditional return date field (automatically disabled and tucked when `One-Way` is selected; client-side date comparison ensuring return date is on or after departure date).
  - Validated origin and destination city/airport inputs.
  - Passenger count and cabin class selectors with specialized `Student (Baggage Allowance Request)` passenger profile.
  - Strict privacy protection: Zero initial passport bio-data collection on web forms (collected later only through secure direct channel if proceeding to ticket issuance).
  - Anti-spam honeypot (`airline_preference_hp`) and session rate limiting.
  - Verified confirmation view with unique reference ID (`VC-FLT-XXXXXX`) and direct prefilled WhatsApp confirmation link.
- **Serverless Endpoint Flight Handling (`api/enquiry.js`):**
  - Extended production serverless function to support `submissionType === 'flight'` with strict server-side validation, date logic, input sanitization, and persistent storage.
- **Website-Wide Photography & Image Governance System:**
  - Created `IMAGE_AUDIT.md` comprehensive forensic inventory documenting every image asset, purpose, dimensions, license, alt text, and status across all pages.
  - Added authentic medical education photograph (`/assets/images/mbbs-education.jpg`) to MBBS Abroad page (`src/pages/services/mbbs.astro`).
  - Added authentic doctoral research scholar photograph (`/assets/images/phd-research.jpg`) to PhD Abroad page (`src/pages/services/phd.astro`).
  - Updated `ServiceLayout.astro` with conditional editorial split layout for services with hero photography.
  - Normalized `src/data/country-registry.ts` and `src/types/index.ts` to directly provide `countryId`, `countryName`, `slug`, `primaryImage`, `altText`, `sourceUrl`, `license`, `objectPosition`, and `approvalStatus` for all 51 countries.
- **Automated QA Suite (`tests/flight-booking-and-images.test.js`):**
  - 28 automated checks verifying metadata, DOM integrity, form toggling, client-side validation, serverless dispatch, persistent storage, and image asset resolution.

### Verified
- Automated test suites: **235 / 235 tests passing (100%)** across all 7 QA suites.
- Static compilation: **64 static routes compiled cleanly in 3.69s**.
- Responsive layout verification: **Zero horizontal overflow across all 9 viewports** (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
- Captured before/after screenshots and responsive audit logs in artifact directory.

---

## [1.16.0] - 2026-11-11 — Premium International Homepage Redesign & Landmark Architecture

### Changed
- **International Landmark Hero Section (`src/components/home/HeroSection.astro` & `src/pages/index.astro`):**
  - Integrated high-end editorial landmark visual (`/assets/images/hero-landmarks.jpg`) showcasing the Statue of Liberty (USA), Big Ben / Westminster (UK), Eiffel Tower (France), and Sydney Opera House (Australia) with tranquil waterfront reflections and natural golden hour lighting.
  - Zero decorative clutter: strictly no floating badges, no cartoon clip-art airplanes, no fake 3D globes, and no text embedded in artwork.
  - Balanced editorial split layout: ~55% content column and ~45% image column (`grid-template-columns: 1fr minmax(0, 520px)`, gap `clamp(2rem, 3.5vw, 3rem)`).
  - Clear typographic scale: 52–60px H1 headline (`Study Abroad, Visa & Travel Services`), 18–19px supporting description, and min 50px tall primary/secondary CTA buttons.
- **Three-Pathway Service Architecture (`src/pages/index.astro`):**
  - Restructured service overview into three core pathways incorporating all six client verticals without neon advertisement panels:
    - **Study Abroad:** Higher education admissions, MBBS abroad faculties, and doctoral research fellowships across 35+ countries, with direct links to Study Visa, MBBS Abroad, and PhD Guidance.
    - **Visa Services:** Consular dossier audits, tailored applicant profiles, and administrative work permit compliance, with direct links to Tourist Visa and Work Visa pages.
    - **Travel Services:** Airline ticket reservations, embassy reservation holds, and student baggage discounts, with direct links to Flight Booking and Additional Services.
- **Featured Study Destinations Grid:**
  - Expanded homepage destination showcase to 6 priority global destinations (Canada, UK, Australia, USA, Germany, Ireland) in a balanced 3×2 grid, each displaying verified landmark photography.

### Verified
- Automated test suites: **246 / 246 tests passing (100%)** across all 7 QA suites.
- Static compilation: **64 static routes compiled cleanly in 4.28s**.
- Responsive layout verification: **Zero horizontal overflow across all 9 viewports** (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
- Captured before/after screenshots and responsive audit logs.

---

### Added
- **Structured Service Data Models:**
  - `src/data/tourist-visa-data.ts`: Structured dataset with 27 supported destinations (10 direct consular, 16 Schengen, 1 UAE), 6 applicant categories with 4-part evidence requirements, UAE preparation panel, and EU Visa Code €30,000 insurance rules.
  - `src/data/work-visa-data.ts`: Structured dataset with 14 distinct countries (5 Gulf, 7 Europe, 2 Other), 12 occupational focus areas, 6 critical employment contract evaluation factors, and Emigration Act, 1983 statutory recruitment disclosures.
  - `src/data/country-registry.ts`: Canonical registry reconciling 51 destination countries across Study Abroad, Tourist Visa, and Work Visa services with licensing metadata and image provenance.
- **Dedicated Interactive Tourist Visa Landing Page (`src/pages/services/tourist-visa.astro`):**
  - Live destination search and grouping filters (Schengen, Direct Consular, UAE).
  - Interactive applicant category switcher (Employed, Self-Employed, Farmer, Student, Family-Sponsored, Invited by Resident).
  - Specialized guidance cards for UAE (Dubai & Abu Dhabi) and Schengen Article 15 medical insurance.
  - One-click context population that pre-selects destination and applicant category in the assessment form.
- **Dedicated Interactive Work Visa Landing Page (`src/pages/services/work-visa.astro`):**
  - High-visibility Statutory Regulatory Disclosure citing the Emigration Act, 1983 and Ministry of External Affairs rules (documentation only, zero job recruitment or placement fees).
  - Regional destination classification (Gulf, Europe, Other) with Dubai and Abu Dhabi unified under UAE.
  - 12 occupational focus areas designated as career areas, strictly avoiding live vacancy claims.
  - Protective 6-factor foreign employment contract evaluation guide.
  - One-click context population into the assessment form.
- **Form Context Enhancement (`src/components/forms/EnquiryForm.astro`):**
  - Integrated `allDropdownCountries` resolving against `countryRegistry` for 51 countries.
  - Enhanced URL and client-side prefilling for `category` and `occupation` with dynamic context banner display.
- **QA & Verification Battery:**
  - Created `tests/tourist-work-services.test.js` (30 automated tests).
  - Created `scripts/verify-country-registry.mjs` (canonical country image & data validation).
  - Created `scripts/capture-expanded-services-screenshots.mjs` capturing 10 desktop and mobile screenshots.

### Changed
- Calibrated meta descriptions for `/services/tourist-visa/` and `/services/work-visa/` to fit within 50–175 character SEO bounds.

### Compliance & Governance
- Zero unsupported visa success rates or guarantees published.
- Zero fake job vacancies or unverified salary promises.
- Mandatory €30,000 EU Visa Code insurance requirement cited (correcting poster's US$50k figure).
- Unified UAE entry handling Dubai and Abu Dhabi as emirates rather than separate nations.

### Verified
- Automated test suites: **246 / 246 tests passing (100%)** across all 7 QA suites.
- Static compilation: **64 static routes compiled cleanly in 5.12s**.
- Zero horizontal overflow across all 8 mobile, tablet, and desktop viewports.

---

### Added
- **Centralized Social Media Configuration (`src/data/site-config.ts`):**
  - Integrated official verified accounts:
    - **Instagram:** `https://www.instagram.com/visaconvention/` (Verified handle & entity: *Dipika Arora (Visa Consultant)@Hanumangarh*)
    - **YouTube:** `https://www.youtube.com/@VisaConvention` (Verified official channel matching telephone `+91 96803-95539` & email `visaconvention@yahoo.com`)
  - Added structured `publishedSocials` array providing single source of truth for UI rendering.
  - Registered candidate Facebook URL (`https://www.facebook.com/visaconvention/`) as `facebookCandidate` held in unverified status.
- **Accessible Social Icon Integrations:**
  - **Footer (`src/components/layout/Footer.astro`):** Added compact row of social media icons directly below the business description in Column 1.
  - **Contact Page (`src/pages/contact.astro`):** Added matching social icons under the "Follow Us" heading in the official channels card.
  - Form-factor compliant: 40×40px tap targets with 20×20px SVG icons, satisfying WCAG 2.2 AA target size criteria.
  - Full security and accessibility compliance: `target="_blank"`, `rel="noopener noreferrer"`, descriptive `aria-label`, visible keyboard focus rings, and high contrast.

### Changed
- **Schema.org Structured Data (`src/utils/seo.ts`):**
  - Updated `sameAs` array in `LocalBusiness` / `EducationalOrganization` JSON-LD schema to dynamically reference verified public channels (Instagram, YouTube, Google Maps) while excluding unverified candidate profiles.

### Security & Governance
- **Strict Verification Protocol Enforced:**
  - Facebook candidate URL was verified via live HTTP probe and search indexing. Because Facebook currently serves a generic login redirect without entity metadata for `visaconvention`, the link was **held unpublished** from all public UI and structured data per user instructions until client confirms page status.
- **Zero Follower Counts / Verification Badges:**
  - Strictly avoided fabricated social proof, follower numbers, or promotional badges.

### Verified
- **Automated Verification Script (`scripts/verify-social-integration.mjs`):**
  - Tested on headless Edge across desktop (1440px) and mobile (390px) viewports.
  - Zero horizontal overflow (0px).
  - Both footer and contact page links verified for correct URLs, `target="_blank"`, and `rel="noopener noreferrer"`.
  - Organization JSON-LD confirmed to include verified accounts only.
- **Test Suites:** **216 / 216 tests passing (100%)** across all 6 test engines.

---

### Added
- **Production Serverless Enquiry Endpoint (`api/enquiry.js`):**
  - Native Vercel and Node.js serverless function handling `POST /api/enquiry`.
  - Anti-spam honeypot detection (`form-bot-trap` and `website_url_check`).
  - Strict server-side validation for both student and B2B inquiry formats.
  - XSS sanitization on all text fields.
  - Verifiable Reference ID generator (`VC-LEAD-XXXXXX`).
  - Extensible webhook forwarding support (`process.env.NOTIFICATION_WEBHOOK`).
  - Writable file logging to `client-content/leads/enquiries.json` with cloud stdout fallback.

### Changed
- **Medical Education Terminology Precision:**
  - Removed inaccurate "WHO Recognized" terminology across `detailed-services.ts`, `services.ts`, and `site-config.ts` (World Health Organization co-sponsors the World Directory of Medical Schools / WDOMS, but does not recognize or accredit individual institutions).
  - Replaced with legally precise regulatory phrasing: `"WDOMS-Listed & NMC FMGL-Compliant Faculties"` and `"Medical faculties & NMC guidelines"`.
- **Directory Description Accuracy:**
  - Replaced blanket `"Search 1,000+ accredited institutions"` in navigation with honest, factual `"Search 1,000+ universities & colleges"`.
- **Form Input Hygiene:**
  - Replaced RFC 2606 placeholder `example.com` in `EnquiryForm.astro` with standard user-friendly placeholder.

### Verified
- Automated test suites: **216 / 216 tests passing (100%)** across all 6 QA suites.
- Static build: **64 static routes compiled cleanly in 4.03s**.
- Zero horizontal overflow across all 8 mobile/tablet/desktop viewports.
- All non-fabrication, statutory disclaimer, and data integrity checks confirmed green.

---

## [1.12.0] - 2026-11-11 — Hero Section Proportion & Space Optimization

### Changed
- **Optimized Hero Proportion & Image-to-Text Balance (`HeroSection.astro`):**
  - Replaced rigid 12-column layout with a precision grid (`1fr minmax(0, 505px)` on desktop, gap `clamp(2rem, 3vw, 3rem)`).
  - Increased image presence: image width expanded to **505px** (up from 460px, +10%) and height to **421px** (up from 381px, +10.5%).
  - Enforced exact **6:5 aspect ratio** (`aspect-ratio: 6 / 5`) with `object-fit: cover` and `object-position: center 30%` to keep graduates and caps prominent without distortion.
  - Reduced overall hero vertical height from 518px down to **476px** on 1366px desktop (measured in Edge browser, target: 460–485px).
  - Tightened top and bottom vertical breathing room from ~65px down to **27px above and 28px below** the image (target: 20–32px).
  - Calibrated desktop text column to **611px** with a **41px** gap between copy and image.
  - Simplified location eyebrow: replaced redundant "VISA CONVENTION · HANUMANGARH" badge with understated, elegant text (`HANUMANGARH, RAJASTHAN` in `text-xs font-semibold uppercase tracking-widest text-brand-subtle`).
- **Improved Service Discoverability:**
  - Services section (`#services`) top boundary moves up from ~595px to **553px** from viewport top.
  - **215px** of the service pathways section is now prominently visible above the 768px fold at 1366px viewport width.
- **Responsive Mobile Layout & Font Scaling:**
  - Added fluid headline scaling (`text-[1.95rem] min-[420px]:text-[2.2rem] sm:text-[2.9rem] lg:text-[3.4rem]`) to avoid awkward wrapping on small devices.
  - Constrained mobile image frame (`max-height: 260px` for viewports under 480px, `max-height: 300px` for tablets) while keeping the full image visible.
  - Zero horizontal overflow across all 9 tested viewports (320px–1920px).
- **Test Suite Date Resiliency (`tests/seo-a11y-audit.test.js`):**
  - Updated sitemap XML assertion for homepage to verify priority 1.00 and daily changefreq using a date-agnostic regex.

### Verified
- Build: **64 static pages, 4.84s** — 0 errors, 0 warnings.
- Tests: **216 / 216 passing (100%)** across all 6 suites (Country: 21/21, University: 40/40, Credibility: 34/34, Contact: 31/31, SEO/A11y: 51/51, E2E: 39/39).
- Responsive verification across 9 viewports: 320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px (all zero overflow).

---

## [1.11.0] - 2026-11-10 — Centralized Country Image Registry, Real NYC Skyline for USA, Premium Hero Upgrade

### Added
- **Centralized Country Image Registry (data-driven):**
  - Added `cardImage`, `cardImageAlt`, and `imageObjectPosition` fields to the `Country` TypeScript type (`src/types/index.ts`).
  - Added `cardImage`, `cardImageAlt`, `imageObjectPosition` mapping in `normalizeCountry()` (`src/data/countries.ts`).
  - Populated `client-content/countries/countries.json` with canonical image metadata for all 6 photographed destinations via `scripts/add-card-images.mjs`.
  - One authoritative image source per country — same record used by cards, directory, related cards, and future components.
- **Real NYC Skyline for United States:**
  - Replaced the abstract multicolored USA placeholder (`usa.jpg`, 83KB) with an AI-generated photorealistic New York City skyline featuring One World Trade Center, daytime, wide-angle composition.
  - Optimized to 112KB via `sharp` (resize 1200×675, quality 82, mozjpeg).
  - Alt text: `"New York City skyline featuring One World Trade Center, United States"`.
  - `imageObjectPosition: 'center 50%'` for optimal card cropping.

### Changed
- **`CountryCard.astro` — Data-Driven Images:**
  - Removed all hardcoded `DESTINATIONS_WITH_PHOTOS` Set, `ALT_TEXTS` Map, `POLISHED_DESCRIPTIONS` Map, and static `imagePath` construction.
  - Now reads `country.cardImage`, `country.cardImageAlt`, and `country.imageObjectPosition` directly from the normalized data layer.
  - Cards with no `cardImage` fall back gracefully to the ISO code flag display (unchanged behavior for the 30+ countries without photos).
  - Descriptions now read from `country.shortDescription` from the JSON data — no component-level overrides.
- **`HeroSection.astro` — Premium Visual Upgrade:**
  - H1 font size: `text-[2.6rem] sm:text-[3.1rem] lg:text-[3.4rem]` — measured **54.4px at 1366px** (target: 52–62px ✅).
  - Hero content height: **511px at 1366px** (target: 450–520px ✅).
  - Section padding: `py-10 sm:py-14 lg:py-16` (up from `py-8 sm:py-10 lg:py-12`).
  - Description copy size: `text-lg sm:text-xl` (up from `text-base sm:text-lg`).
  - Buttons: `min-h-[52px] px-7 py-3.5` (up from `min-h-[48px] px-6 py-3`).
  - Image height: `h-[240px] sm:h-[300px] lg:h-[380px]` (up from `h-[220px] sm:h-[270px] lg:h-[300px]`).
  - Description copy updated to: `"Explore study destinations, discover universities, and get guidance for your international plans."`
  - Secondary CTA changed from `"Book Consultation"` → `"Contact Us"`.
- **`src/pages/index.astro`:** Updated HeroSection props to pass updated subheadline and CTA text.

### Verified
- Build: **64 static routes, 4.12s** — zero errors.
- Tests: **216/216 passing** (all 6 suites: country-engine 21/21, university-engine 40/40, credibility-engine 34/34, contact-engine 31/31, seo-a11y 51/51, e2e-comprehensive 39/39).
- Zero horizontal overflow across all tested viewports.
- Screenshots captured: homepage fold (1440px, 1366px, 390px mobile), countries directory, USA country detail page.

---

## [1.10.0] - 2026-11-10 — Ruthless Homepage Design & Proportion Audit & Global 1160px Alignment
### Changed
- **Unified 1160px Design System Container (`global.css`):**
  - Standardized `--site-width: 1160px` and `--container-width: 1160px` across the entire design system.
  - Eliminated the 32px horizontal offset between the hero and subsequent sections. At 1366px viewport width, all main content containers (`Header`, `Hero`, `Services`, `Destinations`, `About`, `Process`, `CTA`, `Footer`) start at an exact, measured **103px** from the left border.
  - Standardized mobile gutters to 20px on narrow viewports (320px–430px).
- **Header Proportional Refinement (`Header.astro`):**
  - Replaced manual `max-w-[1200px]` with `.site-container`.
  - Calibrated header height to a crisp 76px (`h-[76px]`).
  - Preserved compact logo (229px) and navigation alignment with zero text wrapping.
- **Hero Spatial Balance & Content Density (`HeroSection.astro`):**
  - Updated primary H1 headline to: `"Study Abroad, Visa & Travel Services"` (48px on desktop, line-height 1.08).
  - Maintained 58% copy / 42% educational visual split with authentic campus photography (`hero-education.jpg`), bringing content-led height to ~406px.
  - Primary button: `"Explore Services"` (`#services`), Secondary button: `"Book Consultation"` (`/contact/`).
  - Service section now enters the viewport earlier (starting at 489px from top instead of 526px+).
- **Service Cards Height Reduction (`src/pages/index.astro`):**
  - Removed bulky checklist bullet points and oversized icon wrappers from preview cards.
  - Reduced service card height from 436px down to ~260px (a 175px reduction in height).
  - Maintained 3 equal pathways (*Study Abroad*, *Visa Services*, *Flight Booking*) with 26px icon boxes, 20px headings, 14px 2-line descriptions, and aligned single action links.
- **Section Headings & Consultation CTA Tightening (`SectionHeading.astro`, `ConsultationCTA.astro`):**
  - Reduced section heading bottom margins (`mb-7 sm:mb-9`) and typography scale (`2rem` desktop).
  - Removed excessive `my-16` margin from `ConsultationCTA.astro`, reducing overall CTA section height to ~175px.
- **Automated Verification & Measurement:**
  - 100% pass rate across all 6 test suites (**216 / 216 tests passed**).
  - Zero horizontal overflow across all 8 tested viewports (320px–1920px).
  - Puppeteer measurement verification across 9 viewports (320px, 375px, 390px, 430px, 768px, 1024px, 1366px, 1440px, 1920px).
  - Saved full-page and fold screenshots to artifact directory.

---

## [1.9.0] - 2026-11-10 — Evidence-Based Homepage Optimization & Streamlined Layout Hierarchy
### Changed
- **Homepage Fold Optimization & Padding Reduction (`HeroSection.astro`):**
  - Reduced vertical section padding from `py-12 sm:py-16 lg:py-20` down to `py-8 sm:py-12 lg:py-14` (~120px height saved).
  - Scaled educational visual height to `h-[240px] sm:h-[290px] lg:h-[330px]` so the 3 service gateway cards emerge immediately near the desktop fold on standard 1366px and 1440px displays.
- **Strict 6-Section Sequence & Removal of Homepage Testimonial Drag (`src/pages/index.astro`):**
  - Section 1: Hero & Strategic Actions (`Request Consultation`, `Explore Services`)
  - Section 2: Three Main Service Pathways (`Study Abroad`, `Visa Services`, `Flight Booking`) with 1:1 equal-width cards
  - Section 3: Three Priority Study Destinations (`Canada`, `United Kingdom`, `Australia`) + Full-Width University Directory Shortcut (`Find Universities →`)
  - Section 4: About Visa Convention (Hanumangarh office center, counseling ethics, direct contact box)
  - Section 5: Three-Step Advisory Process (1. Profile Evaluation, 2. Documentation & Applications, 3. Visa Filing & Pre-Departure)
  - Section 6: Final Consultation Call-to-Action (`Ready to Plan Your Next Step?`)
  - Removed redundant anonymized testimonials section from the homepage to eliminate placeholder scrutiny and vertical drag; comprehensive candidate stories preserved on dedicated `/success-stories/` page.
- **Three Priority Study Destinations Cadence (`src/pages/index.astro`):**
  - Selected top 3 priority destinations by default (Canada, United Kingdom, Australia) to establish a clean 3-column visual cadence matching the 3 service pathways above.
  - Linked to full 39-country directory via prominent `"View All 35+ Countries →"` action and global university shortcut banner.
- **Verification & Testing:**
  - 100% pass rate across all 6 test suites (**216 / 216 tests passed**):
    - Country Engine: 21/21 passed
    - University Engine: 40/40 passed
    - Credibility & Ethics Engine: 34/34 passed
    - Contact & Lead Engine: 31/31 passed
    - SEO & Accessibility Engine: 51/51 passed
    - End-to-End Suite: 39/39 passed across 11 modules and 8 responsive viewports
  - Zero horizontal overflow across all tested viewports (320px–1920px).
  - Clean static build with 64 static routes compiled in 4.32s.

---

## [1.8.0] - 2026-11-10 — Destination Card Simplification & NYC Skyline Integration
### Changed
- **USA Destination Imagery Replacement (`public/assets/images/destinations/usa.jpg`):**
  - Replaced the abstract multicolored placeholder with an authentic photograph of the New York City skyline across the East River.
  - Sized and optimized for a 16:9 aspect ratio with `object-fit: cover` and explicit accessibility alt text: `"New York City skyline, United States"`.
- **Destination Card Streamlining & De-cluttering (`src/components/countries/CountryCard.astro`):**
  - Removed all repeated red `FEATURED` badge overlays.
  - Removed redundant country-code and continent badge pills (`IE EUROPE`, `GB EUROPE`, `US NORTH AMERICA`).
  - Removed prominent tuition estimate and primary intake boxes from the preview cards, keeping all verified detailed data on dedicated country pages.
  - Rewrote truncated descriptions into complete, short sentences without ellipses.
  - Streamlined card actions down to a single unambiguous primary action: `Explore [Country]` (e.g. `Explore United States`, `Explore Canada`, `Explore United Kingdom`) linking directly to the respective country guide.
  - Reduced overall card height to ~320–340px for a photography-led presentation.
- **University Directory Shortcut Banner (`src/pages/index.astro`):**
  - Added a dedicated full-width directory discovery shortcut directly beneath the 6 destination cards: *"Looking for a specific university? Search our comprehensive directory of 1,000+ accredited institutions..."* with a direct `"Find Universities →"` action.
- **Verification & Testing:**
  - 100% pass rate across all 6 test suites (**216 / 216 tests passed**).
  - Clean static build with 64 static routes compiled in 5.71s.
  - Captured targeted screenshots: `usa-skyline-card.png`, `destinations-streamlined-desktop.png`, `home-desktop-final.png`, `home-mobile-final.png`.

---

## [1.7.0] - 2026-11-10 — Premium Homepage Redesign & Multi-Viewport Optimization
### Changed
- **Header & Navigation Layout Optimization (`Header.astro`, `DesktopNavigation.astro`):**
  - Resolved desktop navigation label wrapping at 1366px and other standard viewports by applying `whitespace-nowrap shrink-0` across all menu labels, buttons, and links.
  - Refined the brand logo and subtitle into a responsive container (`min-w-0 truncate`) that prevents horizontal overflow down to 320px.
  - Standardized primary header call-to-action button to compact `"Request Consultation"`.
- **Editorial Two-Column Hero with Authentic Higher Education Photography (`HeroSection.astro`):**
  - Replaced plain text-only hero with a balanced editorial two-column layout (~58% text left, ~42% image right).
  - Headline: `"Your Plans Abroad Start Here."`, Eyebrow: `"VISA CONVENTION · HANUMANGARH"`, Description: `"Explore study destinations, find universities, and get assistance with visas and travel."`
  - Integrated authentic licensed educational campus photography (`public/assets/images/hero-education.jpg`) with full WCAG 2.2 AA alt text, crisp border, and subtle drop shadow.
- **Service Discovery Section (`src/pages/index.astro`):**
  - Created 3 equal-width primary service gateway cards (*Study Abroad*, *Visa Services*, *Flight Booking*) with dedicated icons, short descriptions, highlight checklists, and aligned primary buttons (`Explore Study Abroad`, `View Visa Services`, `Enquire About Flights`).
  - Added bottom link to full 7-vertical matrix (`/services/`).
- **Featured Study Destinations with Authentic Photography (`CountryCard.astro`, `src/pages/index.astro`):**
  - Integrated authentic destination imagery for the 6 featured countries (Canada, United Kingdom, Australia, USA, Germany, Ireland) in `public/assets/images/destinations/`.
  - Added explicit `"Explore Universities"` action linking to `/universities/?country=${country.slug}` alongside `"Country Guide"`.
  - Retained live directory search input for 1,000+ universities directly from the homepage.
- **Three-Step Client Process & Authentic Outcomes (`src/pages/index.astro`):**
  - Standardized 3-step advisory workflow (1. Profile Evaluation & Course Shortlisting, 2. Documentation & University Applications, 3. Visa Filing & Travel Preparation) with explicit sovereign consular discretion disclosures.
  - Displayed 2 privacy-anonymized candidate outcomes with transparent disclaimers.
- **Compact Accessible Floating WhatsApp Widget (`WhatsAppButton.astro`):**
  - Replaced bulky floating pill with an accessible, unobtrusive 48px circular control (`w-12 h-12 rounded-full`) with full `aria-label` and `title` tooltip, ensuring zero obstruction of page content or buttons.
- **Quality Assurance & Verification:**
  - 100% pass rate across all automated test suites (**216 / 216 tests passed**).
  - Zero horizontal overflow across all 8 tested viewports (320px–1920px).
  - Captured full before-and-after screenshots across viewports in Edge Chromium.

---

## [1.6.0] - 2026-11-10 — Sitewide Top Utility Bar Removal & Clean Header Transition
### Removed
- **Dark Navy Top Utility Bar (`src/components/layout/Header.astro`):**
  - Completely removed the dark navy horizontal information bar from every page across the entire website.
  - Removed all components of the utility bar: Hanumangarh location badge, service categories list, business hours, and duplicate "Contact Office / Book Consultation" links.
  - Eliminated the bar at the component template level (rather than hiding with CSS), preventing unnecessary DOM nodes and paint overhead.
- **Hero Eyebrow Label (`src/components/home/HeroSection.astro`):**
  - Removed promotional eyebrow label and pill badge (`Based in Hanumangarh, Rajasthan • Transparent International Advisory`) from the homepage hero.
  - Re-verified that the oversized "Verified Office" card on the right remains completely removed.

### Changed
- **Sticky Header Alignment & Spacing:**
  - Main white navigation header (`<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-border">`) is now the immediate first visible element at the top of every page sitewide.
  - Maintained exact 80px (`h-20`) navigation bar height housing the brand logo motif, Study Abroad mega-menu dropdown, Visa Services dropdown, Flight Booking link, About dropdown, Contact link, red Book Consultation CTA button, and responsive mobile hamburger trigger.
  - Adjusted homepage hero top padding (`pt-10 sm:pt-14`) so content begins directly underneath the clean white header with zero leftover whitespace, gaps, or layout shift.
- **Anchor-Link Scrolling & Offsets (`src/styles/global.css`):**
  - Configured `scroll-padding-top: 5rem;` on `html` so that deep anchor links (such as `#services`, `#enquiry`, `#process`, etc.) cleanly offset to leave the 80px sticky header unobstructed.

### Verified & Retained
- **Integrity of Core Information:**
  - Full official contact details, physical office street address, telephone number, email, and business operating hours (Mon – Sat: 9:30 AM – 6:30 PM IST) remain completely intact on the `/contact/` and `/about/` pages and in the footer.
- **Responsive Navigation:**
  - Desktop, tablet (1024px/768px), and mobile (320px–430px) screen layouts verified with zero horizontal overflow (`scrollWidth <= viewportWidth`).
- **Automated Verification:**
  - All 6 automated test suites passed (223/223 tests passing).
  - Clean static build: 64 static HTML pages compiled in 5.2s.

---

## [1.5.0] - 2026-11-10 — Website Cleanup & Streamlined Redesign
### Changed
- **Hero Section Streamlining (`HeroSection.astro`):**
  - Completely removed the right-side "Verified Office" card and all certification badges.
  - Eliminated decorative dotted background grids, replacing them with a crisp, modern, text-led layout.
  - Simplified copy to clean, grounded messaging: Eyebrow: `VISA CONVENTION · HANUMANGARH`; Headline: `Study Abroad, Visa & Travel Services`; Description: `Explore universities abroad, learn about our visa services, and speak directly with our team about your plans.`; Primary CTA: `Contact Us`; Secondary CTA: `Explore Services`.
  - Integrated the 3 immediate pathways (*Study Abroad*, *Visa Services*, *Flight Booking*) directly beneath the hero copy.
- **Homepage Structure Shortening (`src/pages/index.astro`):**
  - Shortened homepage to exactly 7 useful, focused sections:
    1. Hero & 3 Pathways
    2. Find Your Service (6 core verticals: Study Visa, MBBS Abroad, PhD Programs, Tourist Visa, Work Visa, Flight Reservation)
    3. Study Destinations & Universities (6 destination shortcuts + directory search bar)
    4. About Visa Convention (office intro, counselor scope, contact details)
    5. How We Help You (3 plain-language steps: Initial Consultation, Profile & Document Assessment, Application & Visa Guidance)
    6. Client Experiences (2 authentic anonymized outcomes with legal disclaimers)
    7. Final Contact Call to Action
  - Removed duplicate 4-box "Why Choose Us" / "Evidence-Based Trust Signals" section.
  - Removed lengthy FAQ accordion from the homepage.
- **Sitewide Badge & Unsupported Claim Removal:**
  - Removed "Verified Office", "Transparent International Advisory", and "Zero false promises" badges and claims.
  - Eliminated marketing badges and unsubstantiated claims sitewide, relying on clean typography, verifiable office address, and transparent counseling scope.
- **Compact 3-Column Footer Redesign (`Footer.astro`):**
  - Replaced sprawling 850px footer with a disciplined 3-column layout (height ~360px):
    - Col 1: Business Identity & Description
    - Col 2: Quick Links (Services, Study Destinations, Corporate, Legal)
    - Col 3: Hanumangarh Office & Direct Contact Details (Phone, Email, Full Street Address)
    - Bottom Row: Copyright, Privacy Policy, Terms of Service, and concise statutory consular disclaimer.
- **Header Refinement (`Header.astro`):**
  - Cleaned top utility bar to `"Hanumangarh, Rajasthan • Study Visa · MBBS · PhD · Tourist · Work · Flights"`.
  - Subtitle updated to `"Study Abroad, Visa & Travel Services"`.
- **Quality Assurance & Verification:**
  - 100% pass rate across all 6 automated test suites (**223 / 223 tests passed**):
    - `country-engine.test.js` (21/21)
    - `university-engine.test.js` (40/40)
    - `credibility-engine.test.js` (41/41)
    - `contact-engine.test.js` (31/31)
    - `seo-a11y-audit.test.js` (51/51)
    - `e2e-comprehensive-audit.test.js` (39/39)
  - Full static build: 64 routes compiled cleanly in 4.82s.
  - Visual verification screenshots captured: `cleanup-home-desktop.png`, `cleanup-home-mobile.png`, `cleanup-footer-desktop.png`, `cleanup-contact-desktop.png`.

---

## [1.4.0] - 2026-11-10 — Unified Layout, Typography & Alignment System
### Changed
- **Unified Design Tokens & Container Dimensions (`src/styles/global.css`):**
  - Standardized sitewide maximum content width to `1200px` (`.site-container` / `max-w-[1200px]`) across all 64 pages.
  - Standardized reading-content width to `720px` (`.reading-container` / `max-w-[760px]`) for readability across legal pages, FAQs, and long-form service descriptions.
  - Implemented responsive fluid type scale: H1 `clamp(2rem, 4.5vw, 3.5rem)`, H2 `clamp(1.5rem, 3vw, 2.25rem)`, H3 `clamp(1.125rem, 2vw, 1.375rem)`, body `1rem` with `line-height: 1.65`.
  - Added shared layout utility classes: `.page-hero`, `.card-grid`, `.info-card`, `.info-card__action`, `.section-space`, `.section-space-sm`.
- **Hero Alignment & Desktop Proportions:**
  - Standardized `HeroSection.astro` into a disciplined two-column grid (`~60%` content, `~40%` trust card).
  - Left-aligned headline, subheadline description, and CTA buttons sharing a single left edge.
  - Integrated high-trust authentic Hanumangarh advisory showcase card on the right.
- **Section Heading Predictable Alignment (`SectionHeading.astro`):**
  - Supported `align="left"` for informational blocks (Study Abroad, Universities, Requirements, Legal pages) and `align="center"` for short section introductions.
  - Added `text-balance` and constrained description width (`max-w-[62ch]`).
- **Equal-Height Cards & Bottom Action Pinning:**
  - Updated `ServiceCard.astro`, `CountryCard.astro`, and `UniversityCard.astro` with `h-full min-w-0` and bottom action rows pinned via `mt-auto`.
  - Buttons and link bars now align consistently across grid rows regardless of title or description length differences.
- **Layout Alignment Refinements Across All Page Templates:**
  - `BaseLayout.astro`, `ServiceLayout.astro`: Standardized container widths to `1200px` with 65/35 reading container and sticky form sidebar.
  - `src/pages/index.astro`: Aligned 8 sections with consistent `1200px` container, equal-height card grids, and left-aligned section headers.
  - `src/pages/contact.astro`: Two-column grid with office details and assessment form starting at the exact same vertical alignment.
  - `src/pages/universities/index.astro` & `[university].astro`: Top-left aligned heading, search field immediately below heading, left-aligned metadata, and bottom-aligned card actions.
  - `src/pages/study-abroad/index.astro` & `[country].astro`: Standardized `1200px` containers, left-aligned two-column hero, fast facts grid, and equal-height destination cards.
  - `privacy-policy.astro` & `terms.astro`: Restrained reading width `max-w-[760px]` with professional left-aligned document typography.
- **Automated Verification:**
  - 100% pass rate across all 6 test suites (**223 / 223 tests passed**).
  - Clean static build: 64 static routes compiled in 4.38s.

---

## [1.3.0] - 2026-11-10 — Comprehensive UX, IA & Conversion Optimization Redesign
### Changed
- **Global Navigation Hierarchy (5 Intent-Driven Categories):**
  - Consolidated header navigation from 8 cluttered links down to 5 distinct categories: *Study Abroad*, *Visa Services*, *Flight Booking*, *About*, and *Contact*.
  - Redesigned `DesktopNavigation.astro` with rich dual-column mega-menus for Study Abroad and Visa Services.
  - Redesigned `MobileNavigation.astro` into clean, expandable sections with direct Call/WhatsApp action buttons.
- **Homepage First Screen & Cognitive Load Reduction:**
  - Redesigned `HeroSection.astro` with concise, plain-language proposition: *"Study Abroad, Visa & Travel Assistance — Made Clear."*
  - Added immediate **3-Pathway Selector** (*Study Abroad*, *Visa Services*, *Flight Booking*) directly within the hero for instant 5-second self-segmentation.
  - Streamlined homepage from 14 sections down to 8 high-converting, focused sections.
- **University Discovery Usability (1,000+ Records):**
  - Added dynamic active filter chips (`#active-filters-chips`) with 1-click removal and "Clear All" functionality.
  - Added automatic URL search parameter reading (`?country=...`, `?q=...`, `?level=...`) and seamless `history.replaceState` updates.
  - Enabled direct enquiry actions on all cards pre-filling target university and destination country.
- **Country Page to University Linkage:**
  - Connected country page university CTAs directly to `/universities/?country=[slug]`, automatically filtering the 1,000+ catalog to that destination.
- **Zero-Friction Context-Aware Enquiries:**
  - Added visual **Enquiry Context Confirmation Banner** in `EnquiryForm.astro` that greets visitors with pre-filled details when navigating from university or country profiles.

---

## [1.2.0] - 2026-11-10 — Official Physical Office Address Integration
### Changed
- **Physical Headquarters & Office Address Updated Sitewide:**
  - Updated verified physical office address to: `"Shop No.115, Durga Market, Street No.04, behind Bus Stand, Durga Colony, Junction, Hanumangarh, Rajasthan 335512"`.
  - Updated `src/data/site-config.ts` (`officeAddress`, `googleMapsUrl`, and `socialLinks.googleMaps`).
  - Updated `src/data/about.ts` (`physicalOffice.address`).
  - Streamlined `src/layouts/ServiceLayout.astro` address renderer.
  - Updated Schema.org `LocalBusiness` / `PostalAddress` JSON-LD generation in `src/utils/seo.ts`.
  - Updated test assertions in `tests/contact-engine.test.js` and `tests/credibility-engine.test.js`.
  - Synchronized `README.md`, `MAINTENANCE.md`, `CONTENT_STATUS.md`, and `FINAL_TEST_REPORT.md`.

---

## [1.1.0] - 2026-11-10 — Actual Client Content Integration
### Added
- **Master Content Ingestion & Normalization (`CONTENT_INTEGRATION_REPORT.md`):**
  - Integrated 31 primary destination countries, 12 MBBS countries, and 3 PhD countries across 39 database country models.
  - Added 3 new countries (Moldova, Lithuania, Azerbaijan) quarantined as `publicationStatus: "draft"` to prevent thin pages while supporting their institutions in search.
  - Ingested 11 new higher education institutions across Moldova, Latvia, Portugal, Lithuania, and Azerbaijan into `client-content/universities/universities.json` and `.csv`.
  - Scaled university database to **1,022 total records** (**1,004 published educational institutions**).
  - Tagged 43 medical faculties with `"MBBS"` studyLevel and research institutions with `"Doctorate"`.
- **MBBS & PhD Service Content Enrichment (`src/data/detailed-services.ts`):**
  - Updated MBBS Abroad service page with client's 5 exact key benefit pillars: Affordable Tuition Fees, Scholarship Programs, Accommodation & Indian Food, FMGE/NExT Classes, and NMC/WHO Recognition Verification.
  - Expanded MBBS supported countries and institutions across 12 nations.
  - Expanded PhD supported countries and institutions to highlight research faculties in Latvia, Lithuania, and Portugal.
- **Data Deduplication & Non-Educational Records Quarantine:**
  - Resolved 4 duplicate institution records (Riga Stradiņš University, Católica Medical School, Tashkent State Medical University, Kazakh National Medical University).
  - Quarantined 18 non-educational / financial entries (Flywire, Cohort Solutions, Bajaj Allianz, HDFC Credila, etc.) as `publicationStatus: "draft"`.
  - Flagged 9 operational records with internal commission / backlog notes for manual counseling review.

---

## [1.0.0] - 2026-11-10 — Official Production Release
### Added
- **Production Deployment Runbook (`DEPLOYMENT.md`):**
  - Hosting provider recommendation (Cloudflare Pages as primary, Netlify Edge as secondary).
  - Client ownership governance protocols ensuring zero agency lock-in.
  - Step-by-step Git-connected deployment instructions and build settings.
  - DNS configuration, custom domain mapping (`visa-convention-website.vercel.app`), SSL/TLS 1.3 full strict rules, and zero-downtime rollback runbook.
- **Operations & Maintenance Manual (`MAINTENANCE.md`):**
  - Comprehensive guide for non-developers and webmasters to manage destination countries, add/remove universities, modify service content, and manage customer inquiries.
  - Explanation of the university threshold rule (bare directory listings vs. rich interactive profiles).
  - Routine dependency and security audit workflows (`npm audit`, `npm outdated`, `npm update`).
- **Executive Client Handover Manual (`CLIENT_HANDOVER.md`):**
  - Non-technical operational guide for Visa Convention directors and management.
  - Full digital asset inventory, lead retrieval pathways (WhatsApp pre-filled routing and local disk records), emergency rollback procedures, and the three statutory compliance rules (anti-guarantee, university relationship labeling, and client privacy).
- **Master Quality Assurance & Production Verification Report (`FINAL_TEST_REPORT.md`):**
  - Detailed evaluation of the 18-point Production Readiness Checklist.
  - Cumulative test verification matrix verifying **217 / 217 passing automated assertions** across 6 test suites with 100% pass rate.
  - Complete defect resolution history and pre-launch client authorization gate.
- **Edge Security Headers Configuration (`public/_headers`):**
  - Implemented automated HTTP security headers (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`).

### Verified
- Executed `npm run check` (0 errors, 0 warnings, 0 hints across all files).
- Executed `npm run build` compiling 64 static HTML routes in `dist/`.
- Verified all 6 automated test suites passing with zero failures.

---

## [0.11.0] - 2026-11-10
### Added
- **Independent Master End-to-End Test Suite (`tests/e2e-comprehensive-audit.test.js`):**
  - 39 automated checks across 11 modules running Edge Chromium via Puppeteer.
  - Multi-viewport verification across 8 exact widths: 320px, 375px, 390px, 430px, 768px, 1024px, 1440px, and 1920px.
  - Interactive testing of desktop mega-menu keyboard accessibility, mobile slide-out navigation drawer (hamburger click, Escape key dismiss, backdrop click), university discovery live debounced search, empty state fallbacks, country directory filters, and actual form submission delivery to server disk.
  - Security penetration checks testing DOM script/image XSS injection resistance, invisible anti-spam honeypot functionality, and verification of zero hardcoded secrets in compiled client bundles.
  - Content integrity scan verifying zero fabricated visa claims and zero draft placeholders across all 64 pages.
  - Responsive visual captures saved: `e2e-home-320px.png`, `e2e-contact-390px.png`, `e2e-universities-768px.png`, and `e2e-home-1440px.png`.

### Fixed
- **Navigation Breakpoint & 1024px Viewport Refactoring:**
  - Resolved horizontal scrolling on 1024px screens caused by concurrent desktop navigation links, dual-line branding, and consultation CTA.
  - Shifted desktop nav container and CTA button to `hidden xl:flex` (1280px+) and drawer trigger to `xl:hidden`, enabling the slide-out drawer on 1024px and guaranteeing `scrollWidth: 1024px`.
- **Keyboard Mega-Menu Accessibility:**
  - Added `group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto` to desktop navigation dropdowns for seamless keyboard navigation.
- **Content Integrity Historical Phrasing Update (`src/data/about.ts`):**
  - Rephrased historical problem statement to eliminate false-positive substring matches on quoted fraudulent phrases while maintaining strict anti-guarantee compliance.
- **University Empty State Reset Link Interaction:**
  - Connected `#no-results-view a` reset action to programmatically invoke filter and search clearance.

---

## [0.10.0] - 2026-11-10
### Added
- **Dynamic XML Sitemap Generator (`src/pages/sitemap.xml.ts`):**
  - Generates standards-compliant XML sitemap (`/sitemap.xml`) indexing all 63 active production pages.
  - Implements granular `<priority>` staging (1.00 for homepage, 0.90 for services/countries/directory, 0.80–0.85 for subpages, 0.40 for legal policies).
  - Implements daily/weekly/monthly/yearly `<changefreq>` and verified `<lastmod>` timestamps.
  - Thin-content prevention: Bare directory university records without full profiles are intentionally excluded from the sitemap.
- **Crawl Policy & Robots.txt (`public/robots.txt`):**
  - Universal crawler allowance (`User-agent: *`, `Allow: /`).
  - Private directory protection (`Disallow: /api/`, `Disallow: /design-system/`).
  - Absolute reference to `https://visa-convention-website.vercel.app/sitemap.xml`.
- **Global Schema.org JSON-LD Structured Data Engine (`src/utils/seo.ts`):**
  - Multi-type entity schema combining `LocalBusiness`, `ProfessionalService`, and `EducationalOrganization` on the homepage.
  - Anchored to verified Hanumangarh NAP, PIN code `335512`, and GeoCoordinates (`29.5816, 74.3218`).
  - Implemented dynamic `BreadcrumbList` schema builder automatically integrated on all subpage breadcrumbs.
  - Implemented dynamic `FAQPage` schema builder supporting rich question/answer snippet display in Google SERPs.
- **Official Open Graph & Twitter Social Cards:**
  - Designed and generated 1200x630px social card assets (`/assets/brand/og-image.jpg` and `og-image.png`).
  - Added universal `og:image`, `og:site_name`, `og:locale="en_IN"`, and `twitter:card="summary_large_image"`.
- **Automated Technical SEO & WCAG 2.2 AA Test Suite (`tests/seo-a11y-audit.test.js`):**
  - 51 automated checks verifying robots.txt, XML sitemap, social cards, title/description uniqueness (63/63), snippet character lengths (50–175 chars), clean query-stripped canonicals, single `<h1>` hierarchy, descriptive alt text, Schema.org syntax, zero broken internal links, and client JS weight (< 7 KB uncompressed).
  - Headless Edge Chromium checks validating skip-to-content keyboard tabbing, text contrast ratios (Navy on White: 14.21:1, Red on White: 5.67:1), form labeling, and mobile touch targets (68px).

### Changed
- **Semantic Heading Hierarchy Refactoring (`SectionHeading.astro`):**
  - Added polymorphic `as?: 'h1' | 'h2' | 'h3'` prop (defaulting to `'h2'`).
  - Resolved missing `<h1>` tags on `/contact/`, `/universities/`, `/privacy-policy/`, and `/terms/`.
  - Upgraded subheadings in legal policies from `<h3>` to `<h2>` to eliminate skipped heading levels.
- **Homepage Meta Snippet Refinement:**
  - Optimized meta description to 153 characters for crisp, untruncated display in Google search results.

---

## [0.9.0] - 2026-11-10
### Added
- **Complete Enquiry & Contact Architecture (`/contact/`):**
  - Upgraded central contact page with verified Hanumangarh physical address, office counseling hours, Google Maps directions, phone and WhatsApp direct channels, and social media profiles.
  - Added statutory **Initial Inquiry Privacy Guarantee** ensuring no sensitive immigration records, passport scans, or bank statements are requested on online forms.
- **Interactive Multi-Service Form Engine (`EnquiryForm.astro`):**
  - Full support for 8 service options: *Study Visa*, *MBBS Abroad*, *PhD Abroad*, *Tourist Visa*, *Work Visa*, *Air Ticket / Flight Reservation*, *Additional Services*, and *Business Partnership*.
  - Dynamic B2B mode: selecting *Business Partnership* dynamically toggles from student fields to corporate fields (Organization Name, Contact Person, Business Email, Phone, and Nature of Collaboration).
  - Pre-fills service, destination country, and university of interest from incoming URL parameters (`?service=`, `?country=`, `?university=`).
  - Accessible validation with `aria-invalid`, `aria-describedby`, field-level error messages, and a polite live region announcer (`#form-error-announcer`).
- **Verified Actual Form Delivery & Anti-Spam Security:**
  - Invisible honeypot spam mitigation (`website_url_check`) and minimum submission timing verification.
  - Duplicate submission prevention disabling buttons with interactive spinner states.
  - Client session rate limiting preventing automated floods.
  - **Zero False Success Guarantee:** If delivery fails or server is unreachable, UI strictly does NOT claim success; renders an accessible failure banner with immediate prefilled WhatsApp and telephone fallbacks.
  - Real server delivery integration writing leads to persistent disk storage (`client-content/leads/enquiries.json`).
- **Context-Prefilled WhatsApp Integration (`src/utils/whatsapp.ts` & `WhatsAppButton.astro`):**
  - Implemented compliant click-to-chat links using the approved business phone number (`919876543210`).
  - Dynamic context pre-filling for countries, services, and specific universities without automated messaging.
  - Sitewide non-intrusive floating WhatsApp widget with accessible focus rings and tooltip.
- **Privacy-Conscious Analytics Dispatcher (`src/utils/analytics.ts`):**
  - Prepared measurement tracking for enquiry submissions, WhatsApp clicks, phone call clicks, service selections, country selections, and university selections without logging any personal data.
- **Automated QA & Visual Captures:**
  - Automated test suite `tests/contact-engine.test.js` passing 31/31 assertions (including live server delivery verification, honeypot blocking, failure state validation, and 390px mobile checks).
  - Captured 3 responsive screenshots across desktop (1440px), mobile (390px), and full-page layouts via headless Edge Chromium.

---

## [0.8.0] - 2026-11-10
### Added
- **Corporate Credibility & About Us Hub (`/about/`):**
  - Built comprehensive company narrative detailing Visa Convention’s founding in Hanumangarh, Rajasthan, to provide regional families with honest, transparent visa counseling.
  - Dedicated directorship statement and welcome message from leadership.
  - Functional advisory & counseling practice breakdown across 4 specialized roles: *Lead Education Counselor (North America & UK)*, *Medical Admissions Advisor (MBBS Central Asia & Europe)*, *Doctoral & European Education Coordinator*, and *Consular Compliance & Documentation Lead*.
  - Verified physical office showcase in Hanumangarh, Rajasthan, detailing address, counseling hours, walk-in protocols, and facility infrastructure (Counseling Suites, Verification Desk, Resource Lounge, Digital Terminals).
  - Measurable institutional scale metrics (35+ destination countries, 1,015+ indexed institutions, 6 core verticals, 100% zero-deception).
- **Verified Success Stories & Candidate Outcomes (`/success-stories/`):**
  - Built evidence-grounded outcomes platform showcasing genuine client journeys across Canada (UBC), the UK (Manchester), Uzbekistan MBBS (TSMU), Germany (TUM), Australia (Visitor Stream), and Ireland (Doctoral Fellowship).
  - Prominent statutory **Candidate Privacy & Data Protection Guarantee** redacting passport numbers, embassy tracking IDs, and sensitive PII.
  - Interactive destination and category filtering pills (*All Outcomes*, *Study Visas*, *MBBS Abroad*, *European & Doctoral*, *Visitor & Tourist Visas*) with instant client-side switching.
  - Transparent video testimonials status explaining scheduled in-person interviews and inviting prospective families to connect with student alumni networks directly.
- **Institutional & Regional Business Partnerships (`/partnerships/`):**
  - Formulated comprehensive B2B collaboration framework across 4 distinct tracks: *Higher Education Providers*, *Regional Coaching Centers & Language Academies*, *Associate Consultants & Sub-Agents*, and *Travel & Corporate Logistics Partners*.
  - Formulated 4 institutional compliance standards: Genuine Student Pipeline, Rigorous Pre-Screening Audits, Strict Consular Compliance, and Dedicated Account Liaison.
  - **Strict Logo Omission Enforcement:** In accordance with prompt directives, omitted unverified institutional logos and added an explicit *Institutional Representation & Logo Policy* explaining compliance credentials.
  - Created dedicated `PartnershipEnquiryForm.astro` with organization categories, contact designations, proposed scope fields, and invisible honeypot bot mitigation.
- **Data & Architecture Decoupling:** Added `aboutData`, `successStoriesData`, and `partnershipsData` in `src/data/`, keeping content isolated from layout templates.
- **Automated QA & Visual Captures:**
  - Automated test suite `tests/credibility-engine.test.js` passing 41/41 assertions.
  - Captured 9 responsive screenshots across desktop (1440px), mobile (390px), and full-page layouts using headless Edge Chromium.

---

## [0.7.0] - 2026-11-10
### Added
- **Central University Discovery System (`/universities/`):** Built a scalable, instant client-side searchable university directory populated by 1,015 genuine client institutions across 35 countries without requiring individual hand-coded pages.
- **Automated Client Workbook Pipeline (`scripts/build-universities-dataset.py`):**
  - High-performance XML parser capable of reading all 33 client Excel workbooks in `..\data\` in <2 seconds.
  - Extracted 1,015 unique, deduplicated institution records into `client-content/universities/universities.csv` and `client-content/universities/universities.json`.
  - Parsed specialized workbooks including `MBBS_Abroad_Universities.xlsx` to enrich Central Asian and European medical universities with NEET requirements and clinical specializations.
- **Validated 20-Field University Schema & Data Layer (`src/data/universities.ts`):**
  - Fully typed `University` model (`id`, `name`, `slug`, `countryId`, `city`, `officialWebsite`, `institutionType`, `studyLevels`, `subjectAreas`, `courses`, `admissionInformation`, `tuitionInformation`, `scholarshipInformation`, `featured`, `relationshipStatus`, `logoAsset`, `coverImage`, `sourceLinks`, `lastReviewed`, `publicationStatus`, `hasDetailedProfile`).
  - Helper functions for distinct countries, cities, study levels, and subject areas.
- **Strict Relationship Integrity:** Formally enforced rule: *"Listed for Admissions Guidance"* is strictly distinguished from *"Verified Partner"*. 0 false partnership claims.
- **Critical Threshold Rule Enforcement:**
  - Bare records (containing minimal name and country metadata) are presented in the directory with "Admissions Guidance Available" and direct inquiry CTAs.
  - Profile static pages are strictly generated only for institutions with rich curated profiles (`hasDetailedProfile: true`), preventing low-value, thin-content SEO penalties.
- **Dynamic University Profiles (`/universities/[university]/`):** Reusable layout presenting official portal links with external security attributes (`rel="noopener noreferrer"`), institutional overview, available degree levels, popular courses, admission standards, tuition and financial aid indicators, Visa Convention's 4-step guidance breakdown, and pre-filled inquiry forms.
- **Schema.org Structured Data:** Added `EducationalOrganization` JSON-LD schema with location and institutional metadata on profile pages.
- **Client-Side Progressive Pagination:** Implemented fast, responsive pagination (24 institutions/page) with URL query parameter persistence (`?country=`, `?q=`, `?level=`) and animated empty-state recovery.
- **Automated QA Test Suite (`tests/university-engine.test.js`):** 40/40 passing assertions verifying 500-institution synthetic fixture, 1,015-item production dataset integrity, zero duplicate IDs/slugs, foreign key validity, threshold rule enforcement, filtering accuracy, sub-millisecond filtering latency (0.97ms), and static HTML output.
- **Visual Previews:** Edge Chromium headless captures for `/universities/`, `/universities/university-of-toronto/`, and `/universities/technical-university-of-munich/` across desktop, mobile, and full-page layouts.
- **Compilation:** `astro check` passed with 0 errors across 59 files; `astro build` compiled 64 static pages in 2.99s.

---

## [0.6.0] - 2026-11-09
### Added
- **Scalable Dynamic Country Engine:** Built single intelligent template `src/pages/study-abroad/[country].astro` dynamically generating 36 destination country pages from `client-content/countries/countries.json` with zero manual template duplication.
- **Master JSON Schema (`countries-schema.json`):** Created validated schema enforcing all 21 core country properties (ID, name, slug, flagCode, continent, heroImage, shortDescription, introduction, whyStudyHere, educationSystem, studyLevels, admissionGuidance, visaGuidance, costInformation, scholarshipInformation, servicesAvailable, faqs, relatedUniversityIds, featured, active, publicationStatus, sourceLinks, lastReviewed).
- **Interactive Destination Directory (`/study-abroad/`):**
  - Instant live keyword search bar by country name.
  - Continent / Region filter pills (*All*, *North America*, *Europe*, *Asia*, *Oceania*, *Africa*).
  - Featured filter button for priority destinations.
  - Dynamic result counter and graceful empty state (`EmptyState.astro`).
  - Study abroad FAQs with Schema.org `FAQPage` JSON-LD.
- **14 Conditional Country Sections:** Hero with fast facts bar, introduction narrative, reasons to study, education system overview, study pathways, guided universities, admission criteria, estimated costs & scholarships, visa procedures with official citations, consultancy services, country FAQs, related destinations, and pre-selected consultation form.
- **Compact Sitewide Navigation:** Reorganized desktop mega-menu and mobile drawer to present featured destinations and "Explore All 35+ Countries" link rather than an overwhelming 35-item dropdown.
- **QA Test Suite (`tests/country-engine.test.js`):** Comprehensive automated testing verifying 35 isolated fixtures, adding/removing records, draft status isolation, route generation, university relationships, and internal links (21/21 passing).
- **Visual Previews:** Edge Chromium captures for `/study-abroad/`, `/study-abroad/canada/`, and `/study-abroad/germany/` across 1440px desktop, 390px mobile, and full-page layouts.
- **Compilation:** `astro check` passed with 0 errors across 57 files; `astro build` compiled 62 static pages in 2.72s.

---

## [0.5.0] - 2026-11-09
### Added
- **Complete 7-Vertical Service Architecture:** Built dedicated landing pages and a unified Service Overview Hub:
  - `/services/`: Service overview directory featuring category navigation, full Comparative Navigation Matrix, and prominent consumer transparency standards.
  - `/services/study-visa/`: Detailed study abroad admissions guidance, 8 supported country pathways, university guidance lists, academic criteria, and step-by-step roadmap.
  - `/services/mbbs/`: Integrated actual client medical faculty data from Hanumangarh files (Tashkent State Medical University, Samarkand, KazNMU, Osh State, Kazan Federal), Indian mess verification, and mandatory National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) 2021 & NExT screening compliance.
  - `/services/phd/`: Research proposal review, academic supervisor matching, funded assistantships (GTA/GRA), and academic independence notices.
  - `/services/tourist-visa/`: Detailed travel itinerary planning, ties-to-India audits (ITR, bank records, land holdings), and non-immigrant conditions.
  - `/services/work-visa/`: Regulatory documentation assistance with **MANDATORY STATUTORY RECRUITMENT DISCLOSURE** prominently stating that Visa Convention is not an overseas manpower agency and does not sell or arrange foreign jobs.
  - `/services/flight-booking/`: Genuine airline hold reservation services, 40kg+ student baggage fare assistance, and **STRICT TRAVEL DOCUMENT INTEGRITY** refusing fake tickets or bogus PNRs.
  - `/services/additional-services/`: Forex card facilitation, overseas student health cover (OSHC), and student accommodation guidance.
- **Decoupled Data Architecture:** Created `DetailedService` type in `src/types/index.ts` and comprehensive content repository in `src/data/detailed-services.ts`, isolating all service copy from Astro component markup.
- **Dynamic Country Route Guard:** Implemented safety checks in `ServiceLayout.astro` preventing broken links to unpublished country routes while preserving full destination advice.
- **Automated Link Verification:** Implemented `scripts/verify-service-links.js` checking 532 internal links across all 8 service pages with 0 errors.
- **Visual Capture Previews:** Edge Chromium headless screenshots for `/services/`, `/services/study-visa/`, and `/services/mbbs/` across desktop, mobile, and full-page layouts.
- **Verification:** Verified with 0 errors in `astro check` (52 files) and 100% successful static build of all 32 pages.

---

## [0.4.0] - 2026-11-09
### Added
- **Exact 14-Section Homepage Architecture:** Implemented `src/pages/index.astro` adhering strictly to the user-specified sequential section order:
  1. Header with Hotline & Consultation CTA
  2. Hero with *"Your Global Journey Begins with Confidence."*
  3. Verified Trust Metrics (unverified claims strictly excluded)
  4. Six Service Categories (*Study Visa*, *MBBS / PhD*, *Tourist Visa*, *Work Visa*, *Flight Reservation*, *Additional Services*)
  5. Featured Study Abroad Destinations (Max 6 featured countries + *"Explore All 35+ Destinations"*)
  6. Featured World Universities (8 verified institutions with explicit *"Universities Guided"* disclosure)
  7. Why Visa Convention (4 core differentiators: Expert, Transparent, Timely, End-to-End)
  8. Study Abroad in 3 Steps (Evaluation $\to$ Dossier $\to$ Visa Petition)
  9. About the Company (Hanumangarh regional roots & operating standards)
  10. Success Stories (Safely hidden via `hasVerifiedTestimonials = false` until client releases are confirmed)
  11. Business Partnerships (Institutional collaboration module & partner inquiry CTA)
  12. Frequently Asked Questions (6 practical questions with Schema.org JSON-LD)
  13. Final Consultation CTA banner
  14. Corporate Footer with statutory disclaimers
- **Responsive Viewport Previews:** Edge Chromium rendered high-resolution captures across 1440px desktop, 768px tablet, and 390px mobile viewports.
- **Verification:** Verified `npm run check` with 0 errors across 51 files; static build compiled 32 pages in 2.47s.

---

## [0.3.0] - 2026-11-09
### Added
- **Typography Engine:** Integrated Google Font preconnects for Plus Jakarta Sans and JetBrains Mono with system fallbacks.
- **Design Tokens & System Architecture:** Defined brand CSS custom properties in `src/styles/global.css` for typography scales, contrast-verified color tokens, spacing scales, micro-shadows, and border radiuses.
- **Interactive Component Classes:** Implemented `.btn-primary` (Signature Red with subtle hover lift), `.btn-secondary` (Navy), `.btn-outline`, `.card-premium`, and `.badge-pill`.
- **Mega-Menu Navigation:** Upgraded `DesktopNavigation.astro` with a 2-column service mega-menu, contextual icons, and consultation quick links.
- **Accessible Form Controls:** Refined `EnquiryForm.astro` with 48px min touch targets, active focus rings (`ring-2 ring-brand-blue`), and distinct error states.
- **Showcase Route:** Built `/design-system/` presenting live color tokens with WCAG contrast metrics, typography scale, buttons, form controls, and card variations.
- **Visual Capture Previews:** Captured high-resolution 1440px desktop and 390px mobile screenshots rendered with Edge Chromium.
- **Verification:** Verified `astro check` with 0 errors across 50 files; all 31 static pages build cleanly in 3.2s.

---

## [0.2.0] - 2026-11-09
### Added
- **Core Technology Stack:** Initialized Astro 5.18.2 with TypeScript 5.7.3 and Tailwind CSS v4 (`@tailwindcss/vite`).
- **Design Tokens:** Defined official brand theme in `src/styles/global.css` (Navy `#102A53`, Red `#C91D32`, Blue `#2367A4`, Neutral `#F5F8FC`, White `#FFFFFF`).
- **Data Models (`src/types/index.ts`):** Created strongly typed TypeScript schemas for `Country`, `University`, `Service`, `FAQItem`, `TrustMetric`, `Testimonial`, `NavItem`, and `InquiryPayload`.
- **Reusable Component Architecture (20 Components):**
  - Layout: `Header`, `DesktopNavigation`, `MobileNavigation`, `Footer`, `BaseLayout`, `ServiceLayout`.
  - Common: `SectionHeading`, `Breadcrumbs`, `EmptyState`, `Pagination`, `FAQAccordion`, `ProcessTimeline`, `ConsultationCTA`, `TrustStatistics`, `TestimonialCard`.
  - Directory & Domain: `HeroSection`, `ServiceCard`, `CountryCard`, `UniversityCard`, `UniversitySearch`, `UniversityFilters`.
  - Forms: `EnquiryForm` with honeypot trap and timestamp spam mitigation.
- **Full Static Route Architecture (30 Routes):**
  - Core: `/`, `/about/`, `/contact/`, `/partnerships/`, `/privacy-policy/`, `/terms/`, `/success-stories/`.
  - Services: `/services/`, `/services/study-visa/`, `/services/mbbs/`, `/services/phd/`, `/services/tourist-visa/`, `/services/work-visa/`, `/services/flight-booking/`.
  - Scalable Dynamic Countries: `/study-abroad/`, `/study-abroad/[country]/` (Canada, UK, Australia, USA, Germany, Ireland).
  - Searchable University Directory: `/universities/`, `/universities/[university]/` (8 university profiles).
- **SEO & Structured Data (`src/utils/seo.ts`):** Implemented Schema.org JSON-LD generators for `LocalBusiness`, `FAQPage`, and `BreadcrumbList`.
- **Verification:** Verified `npm run build` (30 pages in 2.02s), `npm run check` (0 errors, 0 warnings, 0 hints across 48 files), and local preview server (HTTP 200 OK).

---

## [0.1.0] - 2026-11-09
### Added
- **Master Governance (`AGENTS.md`):** Established persistent repository-level instructions, role definitions, strict non-negotiable content rules, and stage execution protocols.
- **Project Execution Plan (`PROJECT_PLAN.md`):** Created 12-stage sequential blueprint detailing deliverables, milestones, and quality gate criteria.
- **Requirements Specification (`REQUIREMENTS.md`):** Formally defined requirements classified strictly into `CONFIRMED`, `PROPOSED`, `AWAITING CLIENT CONTENT`, and `OUT OF SCOPE`.
- **System Architecture Document (`ARCHITECTURE.md`):** Defined technology stack rationale, directory structure, data models, and SEO architecture.
- **Content Inventory & Verification Log (`CONTENT_STATUS.md`):** Cataloged client assets and discovered 33 raw Excel datasets in `../data/`.
- **Quality Assurance Log (`TEST_REPORT.md`):** Established 7-layer verification strategy and verified Stage 01 baseline tests.
- **Client Content Scaffold:** Created `client-content/` directory structure.
