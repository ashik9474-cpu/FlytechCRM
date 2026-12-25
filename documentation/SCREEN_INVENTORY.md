# Flytech TravelERP — Screen Inventory

**Date:** 25 December 2026  
**Company:** Flytech  

---

## 1. Summary Counts

| Category | Verified Public Screens (Ref) | Proposed B2B ERP Screens | Total Planned |
|---|---:|---:|---:|
| Public Discovery & Home | 1 (8 tabs) | — | 1 |
| Flight Search & Departures | 4 | — | 4 |
| Visa Directory & Packages | 2 | — | 2 |
| Hajj / Umrah / Ziyarat | 5 | — | 5 |
| Tours & Destination Details | 2 | — | 2 |
| Document Services (OTB/Attest/Stamp) | 6 | — | 6 |
| Auth & B2B Portal | 0 (Blocked) | 15+ | 15+ |
| **Total** | **20** | **15+** | **35+** |

---

## 2. Public Screens (Verified Baseline)

| Screen ID | Screen Name | Route | Key Sections / Fields | Actions |
|---|---|---|---|---|
| `PUB-01` | Home Page | `/` | Utility strip, Header nav, Hero banner, 8-tab panel, Filter input, Card grids, Hot Deals, Top Destinations, Footer | Switch tab, filter, click `GO`, click `Book Now`, open `B2B Login` |
| `PUB-02` | International Flight Results | `/flights/international/[code]` | Route group headers (`COK–DXB`, `IXE–DXB`), Date (`DD MMM YYYY`), Airline logo, `FROM`/`TO`, `DEP`/`ARR`, `AVAILABLE SEATS`, Fare (`₹`), Luggage | Filter/sort (Flytech addition), `Book Now` |
| `PUB-03` | Domestic Flight Results | `/flights/domestic/[code]` | Date at far left, Airline logo, `FROM`/`TO`, `DEP`/`ARR`, `AVAILABLE SEATS`, Fare (`₹` or `SPECIAL` with tooltip), Luggage | Filter/sort, `Book Now` |
| `PUB-04` | Route-Specific Fare List | `/flights/route/[origin]-[dest]` | Blue route bar, dated flight rows, date between destination and green seat badge, fare, baggage | Compare fares, `Book Now` |
| `PUB-05` | 5-Day International Departures | `/departures` | 4-column compact desktop card grid: Airline logo, Fare, Route, Date, green Seats Available, `DEP`/`ARR`, Luggage | Filter/sort (Flytech addition), `Book Now` |
| `PUB-06` | Visa Directory | `/visa` | Live search filter, 53 deduplicated country cards | Filter, `Details` |
| `PUB-07` | Visa Package Detail | `/visa/[country]` | Visa title, Entry type, Visa type (e-visa/sticker), Stay duration, Validity, Processing time, Cost (`₹`), Required documents, Contact person | `Enquire` / `Apply` / `Click to Connect` |
| `PUB-08` | Hajj / Umrah / Ziyarat Hub | `/umrah` | 4 navigation cards: Hajj Flights, Umrah/Ziyarat Packages, Umrah Flights, Umrah E-Visa | `More Details` |
| `PUB-09` | Hajj Flights | `/umrah/hajj-flights` | Flight rows or explicit empty-inventory state with enquiry option | `Book Now` / `Enquire` |
| `PUB-10` | Umrah / Ziyarat Packages | `/umrah/packages` | Package duration, Departure hubs, Makkah/Madinah hotels, Per-person fare (or `Call for Price` instead of `₹ 0`), Contacts | `Enquire` / `Select Package` |
| `PUB-11` | Umrah Flights | `/umrah/flights` | Flight rows or explicit empty-inventory state with enquiry option | `Book Now` / `Enquire` |
| `PUB-12` | Umrah E-Visa | `/umrah/visa` | Group vs Individual visa cards, Currency (INR), Price (`₹11,700` ref sample), Entry/Stay rules, Required documents checklist | `Apply` / `Click to Connect` |
| `PUB-13` | Tours Directory | `/tours` | Top destination cards (Kerala, Sri Lanka, Andaman, Saudi Arabia, Madhya Pradesh, etc.) | `View Packages` |
| `PUB-14` | Tour Destination Detail | `/tours/[slug]` | Rating summary, Duration, Tour type, Group size, Overview, Expandable Day 1–N itinerary, Inclusions/Exclusions, 3 Offer cards (Standard/Deluxe/Super Deluxe), Review form (`Name`, `Email`, `Comments`) | Expand day, `Select Offer`, `Post Comment` (with validation) |
| `PUB-15` | OTB Main Directory | `/services/otb` | Country cards (`UAE`, `Qatar`, `Oman`, `Bahrain`, `Kuwait`) | `More Details` |
| `PUB-16` | OTB Package Table | `/services/otb/[country]` | Columns: `Country \| Airline \| Cost \| Contact Person` | `Click to Connect` / `Request OTB` |
| `PUB-17` | Attestation Main Directory | `/services/attestation` | Category cards (`Apostille`, `Saudi`, `UAE`, `Kuwait`, `Bahrain`, `Qatar`, `Emigration` + any DB-configured entries) | Filter, `More Details` |
| `PUB-18` | Attestation Package Table | `/services/attestation/[category]` | Columns: `Country \| Description \| Processing Time \| Cost \| Contact Person` | `Click to Connect` / `Request` |
| `PUB-19` | Visa Stamping Main Directory | `/services/stamping` | Country cards (`Kuwait Visa Stamping`, `Saudi Arabia`) | `More Details` |
| `PUB-20` | Visa Stamping Package Table | `/services/stamping/[country]` | Columns: `Country \| Description \| Processing Time \| Cost \| Contact Person` | `Click to Connect` / `Request` |

---

## 3. Proposed B2B ERP Screens (Unverified in Reference)

| Screen ID | Screen Name | Route | Purpose |
|---|---|---|---|
| `B2B-01` | Login | `/login` | Username/Email, Password, Captcha, Forgot Password |
| `B2B-02` | Dashboard | `/b2b/dashboard` | Summary metrics, Wallet balance, Credit limit, Pending items, Recent bookings |
| `B2B-03` | Flight Search & Booking | `/b2b/flights/book` | Full search (Origin, Dest, Date, Pax, Cabin) & booking checkout |
| `B2B-04` | Booking & PNR Queue | `/b2b/bookings` | Filterable booking table, status badges, ticket download, cancel/refund |
| `B2B-05` | Service Requests | `/b2b/services` | Manage Visa, OTB, Attestation, Stamping, Umrah, and Tour enquiries |
| `B2B-06` | Agent Management | `/b2b/agents` | Agent list, KYC approval, credit limit, commission/markup config |
| `B2B-07` | Agent Wallet & Top-ups | `/b2b/wallet` | Balance, top-up requests, ledger history |
| `B2B-08` | Accounts & Vouchers | `/b2b/accounts` | Receipts, Payments, Credit/Debit Notes, Journals |
| `B2B-09` | Ledgers & Invoices | `/b2b/ledgers` | Customer/Agent/Supplier ledgers, GST Invoice PDF |
| `B2B-10` | Reports & Export | `/b2b/reports` | Sales, Bookings, Cancellations, Refunds, GST, Commission (CSV/XLSX/PDF) |
| `B2B-11` | Inventory Manager | `/b2b/admin/inventory` | CRUD for Flight series fares, Visas, OTB, Attestation, Stamping, Umrah, Tours |
| `B2B-12` | Users & Roles (RBAC) | `/b2b/admin/users` | User accounts, role matrix, permissions |
| `B2B-13` | Suppliers & APIs | `/b2b/admin/suppliers` | Airline/GDS/Hotel mock adapter config |
| `B2B-14` | Company & Branding Settings | `/b2b/admin/settings` | Logo, company name, contact info, GST config, theme |
| `B2B-15` | Audit Logs & Backups | `/b2b/admin/audit` | Action trail and backup status |
