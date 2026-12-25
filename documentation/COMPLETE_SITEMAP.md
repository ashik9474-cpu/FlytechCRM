# Flytech TravelERP — Complete Application Sitemap

**Date:** 25 December 2026  
**Company:** Flytech  
**Baseline:** FlyCreativeNG Public Inspection (19-page report) + Flytech Improved Architecture  

---

## 1. Visual Hierarchy (Mermaid)

```mermaid
flowchart TD
    Root["Flytech Portal (/)"]

    Root --> Util["Utility Strip"]
    Util --> Login["B2B Login (/login)"]
    Util --> ContactInfo["Phone / Email / Social Links"]

    Root --> Nav["Main Navigation Bar"]
    Nav --> Home["1. Home (/)"]
    Nav --> Dep["2. Departures (/departures)"]
    Nav --> Visa["3. Visa (/visa)"]
    Nav --> Umrah["4. Hajj / Umrah / Ziyarat (/umrah)"]
    Nav --> Tours["5. Tours (/tours)"]
    Nav --> Services["6. Services (Dropdown)"]
    Nav --> Contact["7. Contact (#footer_area)"]
    Nav --> Call["Call 24x7 (tel:)"]

    Home --> HomePanel["Home Service Panel (8 Tabs)"]
    HomePanel --> TabInt["1.1 Flights-International -> /flights/international/[code]"]
    HomePanel --> TabDom["1.2 Flights-Domestic -> /flights/domestic/[code]"]
    HomePanel --> TabDep["1.3 Departures (Inline Feed + Filter)"]
    HomePanel --> TabUmr["1.4 Umrah (Seats, Packages, E-Visa)"]
    HomePanel --> TabVis["1.5 Visa Directory Filter"]
    HomePanel --> TabOtb["1.6 OTB Quick Access"]
    HomePanel --> TabAtt["1.7 Attestation Quick Access"]
    HomePanel --> TabStp["1.8 Visa Stamping Quick Access"]
    Home --> HotDeals["1.9 Hot Deals (e.g. /flights/route/CCJ-DMM)"]
    Home --> TopDest["1.10 Top Destinations (/tours/[slug])"]

    Visa --> VisaDetail["3.1 Visa Packages (/visa/[country])"]

    Umrah --> HajjFlights["4.1 Hajj Flights (/umrah/hajj-flights)"]
    Umrah --> UmrahPkg["4.2 Umrah / Ziyarat Packages (/umrah/packages)"]
    Umrah --> UmrahFlights["4.3 Umrah Flights (/umrah/flights)"]
    Umrah --> UmrahVisa["4.4 Umrah E-Visa (/umrah/visa)"]

    Tours --> TourDetail["5.1 Destination Details (/tours/[slug])"]

    Services --> OtbMain["6.1 OTB (/services/otb)"]
    OtbMain --> OtbPkg["6.1.1 OTB Packages (/services/otb/[country])"]
    Services --> AttMain["6.2 Attestation (/services/attestation)"]
    AttMain --> AttPkg["6.2.1 Attestation Packages (/services/attestation/[category])"]
    Services --> StpMain["6.3 Visa Stamping (/services/stamping)"]
    StpMain --> StpPkg["6.3.1 Stamping Packages (/services/stamping/[country])"]
    Services --> SvcHajj["6.4 Hajj Flights (-> /umrah/hajj-flights)"]
    Services --> SvcUmrah["6.5 Umrah Flights (-> /umrah/flights)"]

    Login --> B2B["Proposed B2B ERP Portal (/b2b/*)"]
    B2B --> Dash["Dashboard (/b2b/dashboard)"]
    B2B --> Bookings["Bookings & PNR (/b2b/bookings)"]
    B2B --> Agents["Agents & Wallet (/b2b/agents)"]
    B2B --> Accounts["Accounts & Finance (/b2b/accounts)"]
    B2B --> Reports["Reports & Exports (/b2b/reports)"]
    B2B --> Admin["Administration (/b2b/admin)"]
```

---

## 2. Numbered Navigation Register

| Ref ID | Menu / Control | Flytech Route | Reference JSP Equivalent | Verification Status |
|---|---|---|---|---|
| `1` | Home | `/` | `index.jsp` | Verified (Public) |
| `1.1` | Flights-International (Tab) | `/#flights-international` | `index.jsp` tab | Verified (Public) |
| `1.1.1` | GO → Destination Results | `/flights/international/[code]` | `SearchFlightDest.jsp` | Verified (DMM, DXB sampled) |
| `1.2` | Flights-Domestic (Tab) | `/#flights-domestic` | `index.jsp` tab | Verified (Public) |
| `1.2.1` | GO → Domestic Results | `/flights/domestic/[code]` | `Domestic_SearchFlightDest.jsp` | Verified (BOM sampled) |
| `1.3` | Departures (Inline Tab) | `/#departures` | `index.jsp` tab | Verified (Public) |
| `1.4` | Umrah (Tab) | `/#umrah` | `index.jsp` tab | Verified (Public) |
| `1.5–1.8` | Visa / OTB / Attestation / Stamping Tabs | `/#visa`, `/#otb`, `/#attestation`, `/#stamping` | `index.jsp` tabs | Verified (Public) |
| `1.9` | Hot Deals | `/#hot-deals` | `index.jsp` section | Verified (Public) |
| `1.9.1` | Route Deal (e.g. CCJ–DMM) | `/flights/route/[origin]-[dest]` | `SearchFlightSourceDest.jsp` | Verified (CCJ–DMM) |
| `1.10` | Top Destinations | `/#top-destinations` | `index.jsp` section | Verified (Public) |
| `2` | Departures (Header) | `/departures` | `RecDep.jsp` | Verified (Public) |
| `3` | Visa | `/visa` | `VisaMain.jsp` | Verified (Public) |
| `3.1` | Visa Packages | `/visa/[country]` | `VisaPackages.jsp` | Verified (Malaysia sampled) |
| `4` | Hajj / Umrah / Ziyarat | `/umrah` | `UmrahMain.jsp` | Verified (Public) |
| `4.1` | Hajj Flights | `/umrah/hajj-flights` | `HajjFlights.jsp` | Partially verified (empty/truncated) |
| `4.2` | Umrah / Ziyarat Packages | `/umrah/packages` | `UmrahPackages.jsp` | Verified (Public) |
| `4.3` | Umrah Flights | `/umrah/flights` | `UmrahFlights.jsp` | Partially verified (empty state) |
| `4.4` | Umrah E-Visa | `/umrah/visa` | `UmrahVisa.jsp` | Verified (Public) |
| `5` | Tours | `/tours` | `TourMain.jsp` | Verified (Public) |
| `5.1` | View Packages / Destination Detail | `/tours/[slug]` | `DestinationDetails.jsp` | Verified (Kerala link sampled) |
| `6` | Services (Dropdown) | Header menu only | Header dropdown | Verified (Public) |
| `6.1` | OTB (OK to Board) | `/services/otb` | `OtbMain.jsp` | Verified (Public) |
| `6.1.1` | OTB Packages | `/services/otb/[country]` | `OtbPackages.jsp` | Verified (UAE sampled) |
| `6.2` | Attestation | `/services/attestation` | `Attestation.jsp` | Verified (Public) |
| `6.2.1` | Attestation Packages | `/services/attestation/[category]` | `AttestationPackages.jsp` | Verified (Apostille sampled) |
| `6.3` | Visa Stamping | `/services/stamping` | `StampingMain.jsp` | Verified (Public) |
| `6.3.1` | Stamping Packages | `/services/stamping/[country]` | `StampingPackages.jsp` | Verified (Kuwait sampled) |
| `6.4` | Hajj Flights | `/umrah/hajj-flights` | `HajjFlights.jsp` | Repeat of `4.1` |
| `6.5` | Umrah Flights | `/umrah/flights` | `UmrahFlights.jsp` | Repeat of `4.3` |
| `7` | Contact | `/#footer_area` | `#footer_area` | Verified (Public) |
| `8` | B2B Login & Portal | `/login`, `/b2b/*` | `www.flycreative.in/B2BWEB/` | Proposed (Blocked in reference) |

---

## 3. Structural Improvements Over Reference Sitemap

1. **Deduplicated & Consistent Routes:** Clean RESTful URLs (`/flights/international/DXB`) instead of mixed `.jsp` filenames with unshared POST forms.
2. **Unified Global Search:** Actually implements the header/shared `Search here...` box to query flights, visas, tours, and services.
3. **Reconciled Attestation Categories:** Reference showed 7 categories on `Attestation.jsp` vs 9 links on the Home tab; Flytech uses a single database-backed source of truth.
4. **Integrated B2B Portal:** Instead of bouncing users out to an external domain (`www.flycreative.in/B2BWEB/`) with a broken session/anti-devtools wall, Flytech hosts the public portal and B2B ERP inside one unified Next.js + NestJS platform.
