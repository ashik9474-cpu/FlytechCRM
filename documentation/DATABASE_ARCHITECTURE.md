# Flytech TravelERP — Database Architecture (PostgreSQL + Prisma)

**Date:** 25 December 2026  
**Database Engine:** PostgreSQL (data directory stored at `D:\TravelERP\database\pgdata`)  
**ORM:** Prisma ORM  
**Money Precision:** `DECIMAL(14, 2)` for all currency amounts (`INR`)  

---

## 1. Entity Groups (Core Schema Blueprint)

### A. Organization, Users & RBAC
- `company_settings` — Company name, logo path, support phone/email, WhatsApp, GSTIN, default currency (`INR`), date format (`DD/MM/YYYY`), theme tokens.
- `branches` — Head office & branch offices.
- `roles` — Configurable roles (`SUPER_ADMIN`, `COMPANY_ADMIN`, `BRANCH_MANAGER`, `ACCOUNTANT`, `BOOKING_EXECUTIVE`, `TRAVEL_AGENT`, `SUB_AGENT`, `SUPPORT_EXECUTIVE`).
- `permissions` — Granular matrix (`module`, `action`: `VIEW`, `CREATE`, `EDIT`, `DELETE`, `APPROVE`, `REJECT`, `EXPORT`, `PRINT`, `CANCEL`, `REFUND`).
- `role_permissions` — Many-to-many mapping.
- `users` — Credentials (bcrypt/argon2 hash), role, branch, status, last login.
- `audit_logs` — Immutable trail (`user_id`, `action`, `entity`, `entity_id`, `old_value_json`, `new_value_json`, `ip`, `created_at`).

### B. Agents & Wallets
- `agents` — Business profile, KYC docs path, parent agent (for sub-agents), approval status, credit limit, commission rule, markup rule.
- `agent_wallets` — Current balance (`DECIMAL(14,2)`), credit used, locked balance.
- `wallet_transactions` — Immutable ledger (`CREDIT`, `DEBIT`, `REFUND`, `TOPUP`, `ADJUSTMENT`), reference ID, balance before/after.
- `topup_requests` — Bank transfer proof, amount, status (`PENDING`, `APPROVED`, `REJECTED`), reviewed by.

### C. Master Data & Suppliers
- `airports` — `iata_code` (PK/unique), city, country, is_international, is_domestic_hub.
- `airlines` — `code`, name, logo path, active flag.
- `suppliers` — Airline/GDS/Visa/Hotel suppliers, `is_mock` flag, encrypted API config reference.

### D. Flights & Series Fare Inventory
- `flight_inventory` — `origin_code`, `destination_code`, `airline_id`, `supplier_id`, `departure_at`, `arrival_at`, `arrival_day_offset`, `checkin_baggage`, `cabin_baggage`, `meal_included`, `fare_type` (`NUMERIC`, `SPECIAL`, `ON_REQUEST`), `base_fare`, `tax_amount`, `total_fare`, `seats_total`, `seats_available`, `is_hot_deal`, `is_active`.

### E. Visa, Pilgrimage, Tours & Document Services
- `visa_countries` — Deduplicated country master (53+ countries), slug, flag/image.
- `visa_packages` — `country_id`, title, entry type, visa type, stay duration, validity, processing time, cost (`DECIMAL`), required docs (JSON), contact person.
- `umrah_packages` — Title, duration, departure hubs, Makkah/Madinah hotel details, `fare_type`, price, inclusions.
- `umrah_visa_rates` — `GROUP` vs `INDIVIDUAL`, price, max stay, entry type, required documents.
- `tour_destinations` — Slug, name, location, summary, rating, duration, tour type, group size, overview, inclusions, exclusions.
- `tour_itinerary_days` — `destination_id`, `day_number`, title, description.
- `tour_offer_tiers` — `destination_id`, tier (`STANDARD`, `DELUXE`, `SUPER_DELUXE`), valid from/till, price, details.
- `tour_reviews` — `destination_id`, name, email, rating, comment, status (`PENDING`, `APPROVED`, `REJECTED`).
- `otb_rates` — Country, airline, cost, contact person.
- `attestation_categories` — Single source of truth for Home tab & `/services/attestation`.
- `attestation_rates` — Category, country, description, processing time, cost, contact person.
- `stamping_rates` — Country, description, processing time, cost, contact person.

### F. Bookings, Enquiries & Finance
- `bookings` — `booking_ref`, `booking_type` (`FLIGHT`, `VISA`, `UMRAH`, `TOUR`, `OTB`, `ATTESTATION`, `STAMPING`), `agent_id`, `created_by`, `is_simulated`, `pnr`, `status`, `total_amount`, `commission`, `markup`, `tax_amount`.
- `booking_passengers` — Passenger manifest (title, first/last name, DOB, passport no, nationality, type `ADT`/`CHD`/`INF`).
- `service_enquiries` — Unified enquiries from public `Book Now` / `Click to Connect` forms.
- `cancellation_requests` — `booking_id`, reason, fee, refund amount, status, approved by.
- `vouchers` — `RECEIPT`, `PAYMENT`, `SALES`, `PURCHASE`, `CREDIT_NOTE`, `DEBIT_NOTE`, `JOURNAL`.
- `ledger_entries` — Double-entry accounting lines (`account_type`, `account_id`, `debit`, `credit`, `voucher_id`, `posted_at`).
- `invoices` — Invoice number, GST breakdown (`CGST`, `SGST`, `IGST`), PDF path.

---

## 2. Design Principles
- All monetary columns use `DECIMAL(14, 2)` — never `FLOAT`.
- Atomic DB transactions (`prisma.$transaction`) for seat deduction + wallet debit + ledger posting.
- Soft-deletes (`deleted_at` or `is_active`) on business records so historical audit trails stay intact.
- Clear `is_simulated` boolean on bookings and API calls until live production GDS/airline integrations are authorized.
