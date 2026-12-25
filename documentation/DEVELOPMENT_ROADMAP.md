# Flytech TravelERP — Development Roadmap

**Date:** 25 December 2026  
**Workspace:** `D:\TravelERP`  
**Repository:** `https://github.com/ashik9474-cpu/FlytechCRM.git`  

---

## Phase Overview

| Phase | Name | Scope | Status |
|---|---|---|---|
| **Phase 1** | Reference Analysis & Architecture | Storage check, GitHub setup, 10 specification documents, startup verification script | **Complete (Awaiting Approval)** |
| **Phase 2** | Public Portal & Interface Shell | Next.js + TypeScript + Tailwind setup in `D:\TravelERP\frontend`, Header/Utility bar/Footer, Home 8-tab panel, Flights, Departures, Visa, Umrah, Tours, OTB, Attestation, Stamping, Login & B2B layout shell | Pending Approval |
| **Phase 3** | Backend, Database & RBAC | NestJS API in `D:\TravelERP\backend`, PostgreSQL on `D:\TravelERP\database`, Prisma schema + migrations + seed data (sample Flytech routes, 53 visas, services), JWT auth, RBAC guards, Audit logging | Pending |
| **Phase 4** | Travel Operations | End-to-end flight search (with origin/date/pax/cabin filters), atomic seat booking drawer, simulated PNR adapter, PNR queue, cancellation/refund workflow, enquiry management for Visa/OTB/Attestation/Stamping/Umrah/Tours | Pending |
| **Phase 5** | Accounts, Wallets & Reports | Agent registration/KYC, wallet top-up approvals, double-entry ledger, receipts/payments/credit/debit notes, GST invoicing, CSV/Excel/PDF exports | Pending |
| **Phase 6** | Testing & Verification | Functional, navigation, validation, RBAC, DB decimal precision, responsive desktop/laptop visual checks, and Seagate storage isolation verification | Pending |

---

## Immediate Next Step (Phase 2 Kickoff)
Once you approve Phase 1, we will scaffold the **Next.js (App Router, TypeScript, Tailwind)** frontend inside `D:\TravelERP\frontend\` with `npm_config_cache` and temp directories pointed to `D:\TravelERP\cache\` and `D:\TravelERP\temp\`, build the complete public portal sitemap pages with clean sample data, verify navigation across every route, and push straight to GitHub (`FlytechCRM`).
