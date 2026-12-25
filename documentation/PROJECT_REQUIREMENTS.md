# Flytech TravelERP (FlytechCRM) — Project Requirements

**Date:** 25 December 2026  
**Company:** Flytech  
**Workspace:** `D:\TravelERP` (External Seagate Expansion Drive)  
**Repository:** `https://github.com/ashik9474-cpu/FlytechCRM.git`  
**Phase:** Phase 1 — Reference Analysis & Complete Specification  

---

## 1. Purpose & Scope

Build a complete, enterprise-grade B2B Travel Management & Public Booking Portal for **Flytech** (`FlytechCRM` / `TravelERP`).

This specification uses the 19-page browser inspection of **FlyCreativeNG** (`https://flycreativekdr.com:8443/FlyCreativeNG/`) as the primary verified baseline for public-facing travel modules, and defines the **complete improved Flytech architecture**—clearly separating:

- **Verified Reference Features** (observed directly on FlyCreativeNG's public site)
- **Proposed B2B / ERP Extensions** (standard enterprise B2B travel portal capabilities; FlyCreativeNG's separate B2BWEB portal at `www.flycreative.in/B2BWEB/` blocked access before showing a dashboard and remains unverified)

---

## 2. Core Functional Modules

### A. Public Portal & Travel Discovery (Verified Baseline + Improvements)
1. **Home & Multi-Service Search Panel (`/`):**
   - Top utility strip (social links, phone, email, B2B Agent Login CTA).
   - Horizontal main navigation (`Home`, `Departures`, `Visa`, `Hajj / Umrah / Ziyarat`, `Tours`, `Services` dropdown, `Contact`, `Call 24×7`).
   - 8-tab service panel: `Flights-International`, `Flights-Domestic`, `Departures`, `Umrah`, `Visa`, `OTB`, `Attestation`, `Stamping`.
   - Hot Deals section & Top Destinations showcase.
   - Unified global search bar (fixing the reference's unverified `Search here...` input).
2. **Flight Inventory & Route Search:**
   - International destination search (24+ verified airport codes).
   - Domestic destination search (5+ verified Indian hubs).
   - 5-Day Departures grid (compact 4-column desktop cards).
   - Route-specific fare listings (`Origin → Destination`, e.g., `CCJ–DMM`).
   - Inline departure browsing with live free-text filter.
   - **Flytech Improvements:** Add Origin selector, Travel Date picker, Passenger count (ADT/CHD/INF), Cabin class, explicit empty-state messaging, normalized baggage & meal format, numeric/explanation badge for `SPECIAL` fares, and consistent `Book Now` flow (in-app booking drawer + optional WhatsApp handoff).
3. **Visa Services Directory & Packages:**
   - Country directory (53 deduplicated countries — fixing the reference's duplicate `THAIWAN`/`TAIWAN` entries) with search filter.
   - Visa package detail view: stay duration, validity, entry type, processing time, required documents, cost (INR), and direct enquiry/application trigger.
4. **Hajj / Umrah / Ziyarat:**
   - Dedicated hub for Hajj Flights, Umrah Packages (Makkah/Madinah accommodation, direct flights, duration), Umrah Flights, and Umrah E-Visa (Group vs Individual pricing & document checklist).
5. **Tours & Destination Packages:**
   - Top destination cards leading to detailed itineraries (Overview, Day-by-day expandable itinerary, Inclusions/Exclusions, Location, 3-tier Offer Cards: Standard / Deluxe / Super Deluxe, and validated Review submission with moderation).
6. **Value-Added Document Services:**
   - **OTB (OK to Board):** Country & airline-specific pricing (`Country | Airline | Cost | Contact`).
   - **Attestation:** Apostille, Embassy/MOFA, HRD, Emigration (`Country | Description | Processing Time | Cost | Contact`).
   - **Visa Stamping:** Country-wise stamping packages (`Country | Description | Processing Time | Cost | Contact`).

### B. B2B Agent Portal & ERP (Proposed — Pending Reference B2B Access)
1. **Authentication & Session Management:** Login (with optional CAPTCHA), Forgot Password, Change Password, Role-Based Access Control (RBAC), Logout, session timeout.
2. **B2B Dashboard:** Business summary, booking counts, pending requests, available wallet balance, credit limit, outstanding dues, recent transactions, notifications, quick-access links.
3. **Flight Booking & PNR Management:** Hold/confirm booking, passenger manifest entry, PNR tracking, ticket generation (PDF), cancellation, rescheduling, refund requests.
4. **Agent & Sub-Agent Management:** Registration, KYC approval, credit limits, wallet top-up, commission/markup rules, agent ledger statements, sub-agent hierarchy.
5. **Accounts & Finance:** Receipts, payments, sales/purchase registers, credit/debit notes, journal entries, customer/supplier/agent ledgers, bank reconciliation, GST invoicing, financial reports.
6. **Reports & Exports:** Booking, sales, cancellation, refund, collection, commission, agent-wise, supplier-wise, date-wise, GST reports with Excel/CSV/PDF export.
7. **Administration:** Branding settings (logo, company name, contact details), branch management, employee/user/role/permission management, supplier & API adapters, audit logs, backup/restore.

---

## 3. Non-Functional Requirements

- **Storage Isolation:** 100% of project files, dependencies, caches, temp files, database data, logs, and backups must live inside `D:\TravelERP` on the Seagate Expansion Drive.
- **Currency & Locale:** Indian Rupee (`₹`, `en-IN` grouping, e.g., `₹36,000.00`), dates in `DD/MM/YYYY` (with `DD MMM YYYY` on compact flight cards), decimal arithmetic (no floating-point errors for money).
- **Security:** RBAC enforced on both frontend and backend; no hardcoded secrets; `.env`, DB, logs, and uploads excluded from Git; mock adapters used for airlines/payments during development.
- **Reliability:** Zero dead buttons, zero broken links, explicit empty/error states, clear distinction between simulated (dev) and live transactions.
- **Visual Direction:** Compact, operational B2B travel interface (exact styling and branding refinements scheduled for Phase 2 after structure approval).
