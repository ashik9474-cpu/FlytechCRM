# Flytech TravelERP — Workflow Documentation

**Date:** 25 December 2026  
**Company:** Flytech  

---

## 1. Verified Public Workflows (From Reference PDF)

### Workflow A — Compare Fares by Destination (International / Domestic)
1. User opens `/` (`Home`).
2. User selects `Flights-International` (default) or `Flights-Domestic` tab.
3. Optional: Filter airport cards by city, airport code, or country (International tab).
4. Click `GO` on the desired destination card.
5. System displays route-grouped dated rows (`/flights/international/[code]` or `/flights/domestic/[code]`).
6. User compares departure/arrival times, seat count, baggage allowance, and fare.
7. User clicks `Book Now` → opens Flytech Booking/Enquiry Drawer (instead of jumping abruptly to an external domain).

### Workflow B — Browse Departures Without Choosing an Airport
- **Path B1 (Inline Home Feed):** Home → `Departures` tab → optional free-text filter (e.g., `DMM` matches both origin and destination) → review compact flight cards → `Book Now` (opens Booking Drawer or WhatsApp handoff).
- **Path B2 (5-Day Grid):** Header → `Departures` → `/departures` (`International Flights in 5 Days`) → 4-column card grid → `Book Now`.

### Workflow C — Compare Route-Specific Hot Deals
1. Home → Hot Deals → click route card (e.g., `CCJ–DMM`).
2. System navigates to `/flights/route/CCJ-DMM`.
3. User inspects dated fares sorted chronologically.
4. User clicks `Book Now`.

### Workflow D — Visa / OTB / Attestation / Visa Stamping Discovery
1. User navigates via Header, `Services` dropdown, or Home tab.
2. User optionally filters directory cards by country/category.
3. User clicks `Details` / `More Details`.
4. System renders structured specification table (cost, processing time, required documents, contact person).
5. User clicks `Click to Connect` / `Request Service` (logs enquiry in DB for Flytech B2B staff).

### Workflow E — Tours & Reviews
1. Tours → select destination card → `/tours/[slug]`.
2. User reviews overview, expandable day-by-day itinerary, inclusions/exclusions, and 3-tier offer cards (`Standard`, `Deluxe`, `Super Deluxe`).
3. User can click `Select Offer` (opens booking/enquiry form) OR submit a review (`Name`, `Email`, `Comments`) with client + server validation and admin moderation queue.

---

## 2. Proposed B2B Operational Workflows (Flytech ERP)

### Workflow F — Agent Flight Booking & Ticketing (Simulated in Dev)
```mermaid
sequenceDiagram
    participant Agent
    participant Portal as Flytech Frontend
    participant API as NestJS Backend
    participant DB as PostgreSQL
    participant Mock as Airline Mock Adapter

    Agent->>Portal: Select Flight & Click Book Now
    Portal->>API: Create Booking Draft (check seats & balance)
    API->>DB: Lock Seat Inventory (Atomic)
    Agent->>Portal: Submit Passenger Manifest
    API->>Mock: Generate Simulated PNR
    API->>DB: Deduct Agent Wallet / Credit Limit & Post Ledger Entry
    API->>DB: Write Audit Log
    API-->>Portal: Booking Confirmed (PNR + PDF Ticket)
```

### Workflow G — Cancellation & Refund
1. Agent submits cancellation request on a `CONFIRMED` / `TICKETED` booking.
2. Status changes to `CANCELLATION_REQUESTED`.
3. Booking Executive / Admin reviews cancellation fee and approves/rejects.
4. On approval: seats optionally restored, credit note generated, wallet refunded (decimal arithmetic), audit log recorded.

### Workflow H — Agent Wallet Top-Up & Approval
1. Agent submits deposit/top-up request with reference number and proof upload (`D:\TravelERP\uploads\`).
2. Accountant verifies and clicks `Approve` or `Reject`.
3. On approval: wallet balance increases, receipt voucher created, agent ledger updated.
