# Flytech TravelERP — UI & Design Specification

**Date:** 25 December 2026  
**Company:** Flytech  
**Note:** Full visual polish and Flytech branding refinements will be executed in Phase 2 after structure approval. This document captures the verified reference layout baseline and compact operational standards.

---

## 1. Visual Tokens (Verified Reference Baseline)

| Token | Value | Usage |
|---|---|---|
| Primary Font | `Inter`, sans-serif (`15px` body) | Body text, tables, forms |
| Tab / Heading Font | `Plus Jakarta Sans`, sans-serif (`13.5px` tabs) | Service tabs, section titles |
| Body Background | `#F4F7FB` | Main page canvas |
| Primary Text | `#0F172A` | Headings, active labels, table values |
| Secondary / Inactive Text | `#475569` | Inactive tabs, metadata, captions |
| Top Utility Bar | Deep Navy (`#081B33`) | Social icons, phone, email, gold B2B Login button |
| Accent Blue | Operational Sky/Ocean Blue (`#0284C7` / `#0B66A8`) | Active tab pill, `Book Now` buttons, `Call 24×7` pill, route bar |
| Accent Amber / Gold | Warm Gold (`#D4A017` / `#B45309`) | `B2B Login` badge/outline, subtle hero highlight |
| Seat Availability Green | Soft Mint BG + Emerald Text | `AVAILABLE SEATS` badge on flight cards |

---

## 2. Layout Structure

1. **Top Utility Strip (~38px):**
   - Left: Social icons, phone, email.
   - Right: `B2B Login` button (gold accent, briefcase icon).
2. **Main Header (~68px, white background):**
   - Left: Flytech Logo (configurable via Admin Settings).
   - Center/Right: Horizontal nav (`Home`, `Departures`, `Visa`, `Hajj / Umrah / Ziyarat`, `Tours`, `Services ▾`, `Contact`).
   - Far Right: `Call 24×7` blue pill button.
3. **Hero + Overlapping Service Panel (`/`):**
   - Dark blue gradient hero with portal badge, headline, subheadline, and 3 service highlight pills.
   - White rounded panel overlapping the hero containing the 8 icon tabs, live filter input (`Filter by city, airport code, or country...`), right-aligned match counter (`X of Y options`), and destination/departure card grid.
4. **Flight Cards & Rows:**
   - **Inline Departures Card:** Left (airline logo, date, route, `DEP/ARR`) | vertical divider | Right (baggage, `₹` fare, available seats, `Book Now`).
   - **5-Day Departures Grid:** 4 compact cards across on desktop. Airline logo + fare on top, centered route, date, green seats badge, `DEP/ARR`, luggage, blue `Book Now`.
   - **Route Result Row:** Blue route bar (`CCJ – DMM`) above full-width compact white rows. Date badge, airline logo, `FROM`/`TO`, green seats box, fare, `Book Now`, luggage.
5. **B2B Portal Shell (Phase 2+):**
   - Compact fixed top bar + collapsible left sidebar (operational density, no oversized SaaS cards, crisp 1px borders, compact tables, `DD/MM/YYYY` dates, `₹` right-aligned numeric columns).
   - Branding (logo, company name, contact phone/email, accent color) loaded dynamically from `company_settings`.
