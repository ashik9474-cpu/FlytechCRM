# Flytech TravelERP — Reference Analysis

**Date:** 25 December 2026  
**Source Material:** 19-page Browser Inspection PDF of FlyCreativeNG (`https://flycreativekdr.com:8443/FlyCreativeNG/`) + User screenshot of `index.jsp`  

---

## 1. Inspection Status

| Area | Status | Notes |
|---|---|---|
| Public Landing Page (`index.jsp`) | Verified | Top strip, nav bar, hero, 8-tab panel, filter, cards, Hot Deals, Top Destinations, footer |
| Flight Search (`SearchFlightDest.jsp`, `Domestic_SearchFlightDest.jsp`, `SearchFlightSourceDest.jsp`, `RecDep.jsp`) | Partially Verified | DMM, DXB, BOM, CCJ–DMM, and 5-day grid sampled |
| Visa (`VisaMain.jsp`, `VisaPackages.jsp`) | Partially Verified | 54 labels observed; Malaysia sampled |
| Hajj / Umrah / Ziyarat (`UmrahMain.jsp` & child JSPs) | Partially Verified | Packages & Umrah Visa observed; Hajj/Umrah Flights empty/truncated |
| Tours (`TourMain.jsp`, `DestinationDetails.jsp`) | Partially Verified | 5 destinations listed; Kerala link sampled |
| Services (`OtbMain.jsp`, `Attestation.jsp`, `StampingMain.jsp` + package JSPs) | Partially Verified | UAE OTB, Apostille, Kuwait stamping sampled |
| Authenticated B2B Portal (`www.flycreative.in/B2BWEB/`) | **Blocked / Unverified** | Displayed `Access Restricted` / anti-devtools wall before dashboard loaded |

---

## 2. Observed Issues in Reference (To Fix in Flytech)

1. **Duplicate Visa Directory Entry:** `THAIWAN` and `TAIWAN` appeared separately among 54 labels. **Fix:** Deduplicate to clean master list of 53 countries.
2. **Inconsistent DMM Search Results:** Searching `DMM` via destination-only `GO` returned empty rows with no message, while `CCJ–DMM` Hot Deal showed active flynas/Saudia rows. **Fix:** Unified query engine + explicit empty-state message.
3. **Inconsistent Baggage Strings:** Observed `30KG - 7KG`, `30 - 07`, `30 kg - 7 kg`, `40 Kg (2 pc) - 7 kg`, `30KG+MEAL - 5`. **Fix:** Structured DB columns (`checkin_baggage`, `cabin_baggage`, `meal_included`).
4. **Placeholder Content on Tours:** Clicking Kerala opened "Amazon evergreen forest" with placeholder text. **Fix:** Real DB-backed itineraries with slug matching.
5. **Ambiguous Zero/Special Pricing:** Umrah package showed `₹ 0 /Per person` and domestic flights showed `₹ SPECIAL` with no explanation. **Fix:** Support `fare_type` (`NUMERIC`, `SPECIAL`, `ON_REQUEST`) with clear UI labels.
6. **Split `Book Now` Destinations:** Inline Departures linked to WhatsApp (`wa.me`), while 5-day grid and search results linked to external `B2BWEB`. **Fix:** Consistent in-app booking drawer + optional WhatsApp enquiry button.
7. **Unreconciled Attestation Count:** Home tab showed 9 `Details` links while `Attestation.jsp` showed 7 categories. **Fix:** Single DB table drives both views.
8. **Missing Search Controls:** No origin, travel date, passenger count, or cabin class selector on flight cards. **Fix:** Add compact filter bar without cluttering the quick airport cards.
9. **Client-Side Form Validation Missing:** Tour review inputs (`Name`, `Email`, `Comments`) lacked HTML `required` and `type="email"` flags. **Fix:** Zod/class-validator validation on both client and server.

---

## 3. Verified Reference Data Snapshot (Seed Reference Only)

- **International Airport Codes (24):** `AUH`, `KWI`, `COK`, `SHJ`, `DXB`, `DMM`, `JED`, `DOH`, `CNN`, `BAH`, `CCJ`, `BOM`, `BLR`, `LKO`, `MCT`, `KUL`, `RKT`, `IXE`, `RUH`, `VNS`, `FJR`, `AAN`, `DMK`, `DEL`.
- **Domestic Hub Codes (5):** `BOM`, `CCJ`, `DEL`, `IXE`, `MAA`.
- **Observed Route Pairs (14 origins on `RecDep.jsp`):** `AUH`, `BAH`, `CCJ`, `CNN`, `COK`, `DEL`, `DMM`, `DXB`, `IXE`, `JED`, `RKT`, `RUH`, `SHJ`, `TRV`.
- **OTB Countries (5):** UAE, Qatar, Oman, Bahrain, Kuwait.
- **Attestation Categories (7 verified):** Apostille, Saudi, UAE, Kuwait, Bahrain, Qatar, Emigration.
- **Visa Stamping (2):** Kuwait Visa Stamping, Saudi Arabia.
- **Tour Destinations (5):** Kerala, Sri Lanka, Andaman, Saudi Arabia, Madhya Pradesh.
