// Flytech TravelERP — Structured Reference & Fictional Seed Dataset
// Clearly separated from live production GDS/airline data.

export interface Airport {
  code: string;
  city: string;
  country: string;
  name: string;
  type: "international" | "domestic";
}

export interface FlightListing {
  id: string;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  travelDate: string; // YYYY-MM-DD
  depTime: string;
  arrTime: string;
  checkinBaggage: string;
  cabinBaggage: string;
  mealIncluded: boolean;
  fareType: "NUMERIC" | "SPECIAL" | "ON_REQUEST";
  fareINR?: number;
  seatsAvailable: number;
  category: "international" | "domestic" | "hajj" | "umrah";
  isHotDeal?: boolean;
  inFiveDayWindow?: boolean;
}

export interface VisaCountry {
  slug: string;
  country: string;
  visaType: string;
  entryType: string;
  stayDuration: string;
  validity: string;
  processingTime: string;
  costINR: number;
  requiredDocs: string[];
  contactPerson: string;
}

export interface UmrahPackage {
  id: string;
  title: string;
  duration: string;
  departureHubs: string;
  makkahHotel: string;
  madinahHotel: string;
  fareType: "NUMERIC" | "ON_REQUEST";
  priceINR?: number;
  highlights: string[];
  contactPerson: string;
}

export interface TourDestination {
  slug: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  duration: string;
  tourType: string;
  groupSize: string;
  startingPriceINR: number;
  overview: string;
  itinerary: { day: number; title: string; details: string }[];
  included: string[];
  excluded: string[];
  offers: {
    tier: "Standard" | "Deluxe" | "Super Deluxe";
    validFrom: string;
    validTill: string;
    priceINR: number;
    details: string;
  }[];
}

export interface OtbRate {
  id: string;
  countrySlug: string;
  country: string;
  airline: string;
  costINR: number;
  contactPerson: string;
}

export interface DocumentServiceRate {
  id: string;
  service: "attestation" | "stamping";
  categorySlug: string;
  categoryLabel: string;
  country: string;
  description: string;
  processingTime: string;
  costINR: number;
  contactPerson: string;
}

export const COMPANY_CONFIG = {
  name: "Flytech",
  tagline: "B2B Aviation & Travel Portal",
  phone: "+91 90000 00000",
  supportLine: "0480 000 0000",
  email: "support@flytechtravel.example",
  whatsappNumber: "919000000000",
  address: "Flytech Travel Hub, Kerala, India",
};

export const INTERNATIONAL_AIRPORTS: Airport[] = [
  { code: "AUH", city: "Abu Dhabi", country: "UAE", name: "Zayed International Airport", type: "international" },
  { code: "KWI", city: "Kuwait", country: "Kuwait", name: "Kuwait International Airport", type: "international" },
  { code: "COK", city: "Cochin", country: "India", name: "Cochin International Airport", type: "international" },
  { code: "SHJ", city: "Sharjah", country: "UAE", name: "Sharjah International Airport", type: "international" },
  { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai International Airport", type: "international" },
  { code: "DMM", city: "Dammam", country: "Saudi Arabia", name: "King Fahd International Airport", type: "international" },
  { code: "JED", city: "Jeddah", country: "Saudi Arabia", name: "King Abdulaziz International Airport", type: "international" },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad International Airport", type: "international" },
  { code: "CNN", city: "Kannur", country: "India", name: "Kannur International Airport", type: "international" },
  { code: "BAH", city: "Bahrain", country: "Bahrain", name: "Bahrain International Airport", type: "international" },
  { code: "CCJ", city: "Calicut", country: "India", name: "Calicut International Airport", type: "international" },
  { code: "BOM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Maharaj Intl", type: "international" },
  { code: "BLR", city: "Bengaluru", country: "India", name: "Kempegowda International Airport", type: "international" },
  { code: "LKO", city: "Lucknow", country: "India", name: "Chaudhary Charan Singh Intl", type: "international" },
  { code: "MCT", city: "Muscat", country: "Oman", name: "Muscat International Airport", type: "international" },
  { code: "KUL", city: "Kuala Lumpur", country: "Malaysia", name: "Kuala Lumpur International Airport", type: "international" },
  { code: "RKT", city: "Ras Al Khaimah", country: "UAE", name: "Ras Al Khaimah Intl Airport", type: "international" },
  { code: "IXE", city: "Mangalore", country: "India", name: "Mangaluru International Airport", type: "international" },
  { code: "RUH", city: "Riyadh", country: "Saudi Arabia", name: "King Khalid International Airport", type: "international" },
  { code: "VNS", city: "Varanasi", country: "India", name: "Lal Bahadur Shastri Airport", type: "international" },
  { code: "FJR", city: "Fujairah", country: "UAE", name: "Fujairah International Airport", type: "international" },
  { code: "AAN", city: "Al Ain", country: "UAE", name: "Al Ain International Airport", type: "international" },
  { code: "DMK", city: "Bangkok", country: "Thailand", name: "Don Mueang International Airport", type: "international" },
  { code: "DEL", city: "Delhi", country: "India", name: "Indira Gandhi International Airport", type: "international" },
];

export const DOMESTIC_AIRPORTS: Airport[] = [
  { code: "BOM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Maharaj Intl", type: "domestic" },
  { code: "CCJ", city: "Calicut", country: "India", name: "Calicut International Airport", type: "domestic" },
  { code: "DEL", city: "Delhi", country: "India", name: "Indira Gandhi International Airport", type: "domestic" },
  { code: "IXE", city: "Mangalore", country: "India", name: "Mangaluru International Airport", type: "domestic" },
  { code: "MAA", city: "Chennai", country: "India", name: "Chennai International Airport", type: "domestic" },
];

export const FLIGHT_LISTINGS: FlightListing[] = [
  {
    id: "FLT-101",
    originCode: "CCJ",
    originCity: "Calicut",
    destinationCode: "DMM",
    destinationCity: "Dammam",
    airline: "flynas",
    airlineCode: "XY",
    flightNumber: "XY 332",
    travelDate: "2026-12-28",
    depTime: "13:55",
    arrTime: "16:15",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 36000,
    seatsAvailable: 1,
    category: "international",
    isHotDeal: true,
    inFiveDayWindow: true,
  },
  {
    id: "FLT-102",
    originCode: "CCJ",
    originCity: "Calicut",
    destinationCode: "DMM",
    destinationCity: "Dammam",
    airline: "Saudia",
    airlineCode: "SV",
    flightNumber: "SV 748",
    travelDate: "2026-12-29",
    depTime: "09:45",
    arrTime: "13:00",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 35000,
    seatsAvailable: 1,
    category: "international",
    isHotDeal: true,
    inFiveDayWindow: true,
  },
  {
    id: "FLT-103",
    originCode: "CCJ",
    originCity: "Calicut",
    destinationCode: "DMM",
    destinationCity: "Dammam",
    airline: "SalamAir",
    airlineCode: "OV",
    flightNumber: "OV 764",
    travelDate: "2026-12-26",
    depTime: "04:05",
    arrTime: "10:40",
    checkinBaggage: "30 KG",
    cabinBaggage: "5 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 24500,
    seatsAvailable: 1,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-104",
    originCode: "DMM",
    originCity: "Dammam",
    destinationCode: "CCJ",
    destinationCity: "Calicut",
    airline: "Saudia",
    airlineCode: "SV",
    flightNumber: "SV 749",
    travelDate: "2026-12-28",
    depTime: "01:05",
    arrTime: "08:50",
    checkinBaggage: "40 KG",
    cabinBaggage: "7 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 33500,
    seatsAvailable: 3,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-105",
    originCode: "COK",
    originCity: "Cochin",
    destinationCode: "DXB",
    destinationCity: "Dubai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 433",
    travelDate: "2026-12-27",
    depTime: "08:05",
    arrTime: "11:05",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 27500,
    seatsAvailable: 4,
    category: "international",
    isHotDeal: true,
    inFiveDayWindow: true,
  },
  {
    id: "FLT-106",
    originCode: "COK",
    originCity: "Cochin",
    destinationCode: "DXB",
    destinationCity: "Dubai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 435",
    travelDate: "2026-12-27",
    depTime: "18:05",
    arrTime: "21:05",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 30500,
    seatsAvailable: 4,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-107",
    originCode: "COK",
    originCity: "Cochin",
    destinationCode: "DXB",
    destinationCity: "Dubai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 435",
    travelDate: "2026-12-27",
    depTime: "18:05",
    arrTime: "21:05",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 31198,
    seatsAvailable: 2,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-108",
    originCode: "COK",
    originCity: "Cochin",
    destinationCode: "SHJ",
    destinationCity: "Sharjah",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 413",
    travelDate: "2026-12-27",
    depTime: "10:10",
    arrTime: "13:00",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 30500,
    seatsAvailable: 2,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-109",
    originCode: "COK",
    originCity: "Cochin",
    destinationCode: "BAH",
    destinationCity: "Bahrain",
    airline: "Gulf Air",
    airlineCode: "GF",
    flightNumber: "GF 271",
    travelDate: "2026-12-28",
    depTime: "04:50",
    arrTime: "07:20",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 22500,
    seatsAvailable: 5,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-110",
    originCode: "IXE",
    originCity: "Mangalore",
    destinationCode: "DXB",
    destinationCity: "Dubai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 813",
    travelDate: "2026-12-29",
    depTime: "23:10",
    arrTime: "01:45",
    checkinBaggage: "30 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 28998,
    seatsAvailable: 6,
    category: "international",
    inFiveDayWindow: true,
  },
  {
    id: "FLT-201",
    originCode: "IXE",
    originCity: "Mangalore",
    destinationCode: "BOM",
    destinationCity: "Mumbai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 1245",
    travelDate: "2027-01-01",
    depTime: "15:10",
    arrTime: "16:55",
    checkinBaggage: "15 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "SPECIAL",
    seatsAvailable: 3,
    category: "domestic",
  },
  {
    id: "FLT-202",
    originCode: "IXE",
    originCity: "Mangalore",
    destinationCode: "BOM",
    destinationCity: "Mumbai",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 1245",
    travelDate: "2027-01-02",
    depTime: "15:10",
    arrTime: "16:55",
    checkinBaggage: "15 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "SPECIAL",
    seatsAvailable: 3,
    category: "domestic",
  },
  {
    id: "FLT-203",
    originCode: "CCJ",
    originCity: "Calicut",
    destinationCode: "DEL",
    destinationCity: "Delhi",
    airline: "IndiGo",
    airlineCode: "6E",
    flightNumber: "6E 6142",
    travelDate: "2027-01-04",
    depTime: "07:20",
    arrTime: "10:35",
    checkinBaggage: "15 KG",
    cabinBaggage: "7 KG",
    mealIncluded: false,
    fareType: "NUMERIC",
    fareINR: 6850,
    seatsAvailable: 9,
    category: "domestic",
  },
  {
    id: "FLT-301",
    originCode: "CCJ",
    originCity: "Calicut",
    destinationCode: "JED",
    destinationCity: "Jeddah",
    airline: "Saudia",
    airlineCode: "SV",
    flightNumber: "SV 742",
    travelDate: "2027-01-12",
    depTime: "03:15",
    arrTime: "07:45",
    checkinBaggage: "40 KG",
    cabinBaggage: "7 KG",
    mealIncluded: true,
    fareType: "NUMERIC",
    fareINR: 42500,
    seatsAvailable: 14,
    category: "umrah",
    isHotDeal: true,
  },
];

// Deduplicated 53-country Visa directory (fixes reference's duplicate THAIWAN/TAIWAN)
const RAW_VISA_COUNTRIES = [
  "Malaysia", "Sri Lanka", "Singapore", "Armenia", "Vietnam", "Cambodia",
  "Bahrain", "UK", "USA", "Canada", "New Zealand", "Australia", "China",
  "Thailand", "UAE", "Oman", "Qatar", "South Korea", "Kuwait", "Azerbaijan",
  "Russia", "Georgia", "Hong Kong", "Ethiopia", "Turkey", "Bangladesh",
  "Saudi Arabia", "Jordan", "Uzbekistan", "Philippines", "Zambia",
  "South Africa", "Laos", "Egypt", "Taiwan", "Albania", "Schengen", "Kenya",
  "Japan", "Morocco", "Moldova", "Brunei", "China (Without Documents)",
  "Ghana", "Iraq", "Indonesia", "Kyrgyzstan", "Tanzania", "Tunisia",
  "Ireland", "Tajikistan", "Myanmar", "India",
];

function toSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const VISA_COUNTRIES: VisaCountry[] = RAW_VISA_COUNTRIES.map((country, idx) => ({
  slug: toSlug(country),
  country,
  visaType: country === "Malaysia" ? "E-Visa (Tourist Single Entry)" : "Tourist / Visit E-Visa",
  entryType: idx % 3 === 0 ? "Single Entry" : "Single / Multiple Entry",
  stayDuration: country === "Malaysia" ? "30 Days" : "30 Days",
  validity: country === "Malaysia" ? "6 Months" : "90 Days",
  processingTime: country === "Malaysia" ? "7–8 Working Days" : "4–7 Working Days",
  costINR: country === "Malaysia" ? 4200 : 3500 + (idx % 6) * 1200,
  requiredDocs: [
    "Passport front & back copy (min. 6 months validity)",
    "Recent passport-size photograph (white background)",
    "Confirmed return flight itinerary (or dummy block)",
    "Hotel confirmation / sponsor details",
  ],
  contactPerson: "Flytech Visa Desk",
}));

export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    id: "UMR-01",
    title: "15 Days Classic Umrah Package",
    duration: "14 Nights / 15 Days",
    departureHubs: "Cochin (COK) & Calicut (CCJ) — Direct Flight",
    makkahHotel: "3-Star Economy Hotel (Shuttle / Walking Distance)",
    madinahHotel: "3-Star Economy Hotel near Markazia",
    fareType: "ON_REQUEST",
    highlights: ["Return Airfare", "Umrah E-Visa", "Hotel Accommodation", "Ziyarat Tours", "Ground Transfers"],
    contactPerson: "Flytech Pilgrimage Desk",
  },
  {
    id: "UMR-02",
    title: "10 Days Executive Umrah & Ziyarat",
    duration: "9 Nights / 10 Days",
    departureHubs: "Cochin (COK) & Kannur (CNN)",
    makkahHotel: "4-Star Hotel (Walking Distance to Haram)",
    madinahHotel: "4-Star Hotel (Markazia Area)",
    fareType: "NUMERIC",
    priceINR: 118500,
    highlights: ["Return Airfare", "Umrah E-Visa", "Breakfast Included", "Guided Ziyarat", "AC Coach Transfers"],
    contactPerson: "Flytech Pilgrimage Desk",
  },
];

export const UMRAH_VISA_RATES = [
  {
    type: "Individual Umrah E-Visa",
    currency: "INR",
    priceINR: 11700,
    entryType: "Multiple Entry",
    maxStay: "90 Days",
    requiredDocs: [
      "Passport Copy",
      "PAN Card Copy",
      "Sponsor Details",
      "Iqama Details of Friends / Relatives",
      "Saudi National Address",
      "Contact Number",
    ],
  },
  {
    type: "Group Umrah Visa",
    currency: "INR",
    priceINR: 10500,
    entryType: "Single / Group Entry",
    maxStay: "30 Days",
    requiredDocs: [
      "Passport Copy (all group members)",
      "White Background Photograph",
      "Confirmed Group Flight & Hotel Voucher",
    ],
  },
];

export const TOUR_DESTINATIONS: TourDestination[] = [
  {
    slug: "kerala",
    name: "Kerala",
    location: "Munnar, Alleppey & Kochi, India",
    rating: 4.8,
    reviewCount: 42,
    duration: "5 Days / 4 Nights",
    tourType: "Family & Group Tour",
    groupSize: "Up to 40 people",
    startingPriceINR: 16500,
    overview:
      "Experience Kerala's misty tea hills in Munnar, wildlife reserves in Thekkady, serene backwater houseboats in Alleppey, and heritage Kochi.",
    itinerary: [
      { day: 1, title: "Arrival at Kochi & Transfer to Munnar", details: "Scenic drive past Cheeyappara and Valara waterfalls; check in and evening leisure." },
      { day: 2, title: "Munnar Sightseeing", details: "Visit Eravikulam National Park, Tea Museum, Mattupetty Dam, and Echo Point." },
      { day: 3, title: "Munnar to Alleppey Houseboat", details: "Board a traditional Kerala houseboat with meals included; cruise the Vembanad backwaters." },
      { day: 4, title: "Kochi Heritage Tour & Departure", details: "Explore Fort Kochi, Chinese Fishing Nets, and Lulu Mall before airport drop." },
    ],
    included: ["Hotel accommodation with breakfast", "AC private vehicle transfers", "Houseboat stay with meals", "Driver allowance & parking"],
    excluded: ["Airfare / train tickets", "Entry tickets & optional activities", "GST (5%) & personal expenses"],
    offers: [
      { tier: "Standard", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 16500, details: "3-star stays, breakfast, AC sedan" },
      { tier: "Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 21900, details: "4-star stays, breakfast + dinner, deluxe houseboat" },
      { tier: "Super Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 28500, details: "5-star resorts, luxury suite houseboat, SUV" },
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    location: "Colombo, Kandy & Bentota",
    rating: 4.7,
    reviewCount: 28,
    duration: "5 Days / 4 Nights",
    tourType: "Group & Honeymoon",
    groupSize: "Up to 30 people",
    startingPriceINR: 34900,
    overview: "Discover Sri Lanka's cultural triangle, lush hill country in Kandy, and golden beaches of Bentota with Colombo city shopping.",
    itinerary: [
      { day: 1, title: "Arrival Colombo → Kandy", details: "Transfer to Kandy with optional Pinnawala stop; Temple of the Tooth visit." },
      { day: 2, title: "Kandy City & Gardens", details: "Royal Botanical Gardens, cultural dance show, and gem museum." },
      { day: 3, title: "Kandy → Bentota", details: "Drive to coastal Bentota; Madu River boat safari and turtle hatchery." },
      { day: 4, title: "Colombo City Tour & Departure", details: "Galle Face Green, shopping, and departure transfer." },
    ],
    included: ["4 nights hotel stay", "Daily breakfast", "AC transport with guide", "Airport transfers"],
    excluded: ["Airfare", "Visa fees", "Personal expenses"],
    offers: [
      { tier: "Standard", validFrom: "2026-12-01", validTill: "2027-04-30", priceINR: 34900, details: "3-star hotels, breakfast" },
      { tier: "Deluxe", validFrom: "2026-12-01", validTill: "2027-04-30", priceINR: 42500, details: "4-star hotels, half board" },
      { tier: "Super Deluxe", validFrom: "2026-12-01", validTill: "2027-04-30", priceINR: 54000, details: "5-star resorts, private chauffeur" },
    ],
  },
  {
    slug: "andaman",
    name: "Andaman",
    location: "Port Blair, Havelock & Neil Island",
    rating: 4.9,
    reviewCount: 35,
    duration: "6 Days / 5 Nights",
    tourType: "Beach & Family",
    groupSize: "Up to 25 people",
    startingPriceINR: 24500,
    overview: "Crystal-clear turquoise waters, Radhanagar Beach, private ferry transfers, and historic Cellular Jail in Port Blair.",
    itinerary: [
      { day: 1, title: "Port Blair Arrival", details: "Corbyn's Cove Beach & evening Light and Sound Show at Cellular Jail." },
      { day: 2, title: "Ferry to Havelock Island", details: "Radhanagar Beach sunset experience." },
      { day: 3, title: "Elephant Beach Water Sports", details: "Snorkelling & coral viewing trip." },
      { day: 4, title: "Neil Island & Return to Port Blair", details: "Natural Bridge, Bharatpur Beach, return ferry." },
    ],
    included: ["Hotel accommodation", "Private cruise tickets", "Daily breakfast", "Sightseeing transfers"],
    excluded: ["Airfare", "Scuba diving charges", "Personal expenses"],
    offers: [
      { tier: "Standard", validFrom: "2026-12-01", validTill: "2027-05-31", priceINR: 24500, details: "3-star hotels & standard ferry" },
      { tier: "Deluxe", validFrom: "2026-12-01", validTill: "2027-05-31", priceINR: 31800, details: "4-star beach resorts" },
      { tier: "Super Deluxe", validFrom: "2026-12-01", validTill: "2027-05-31", priceINR: 42000, details: "Luxury beachfront villas" },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    location: "Riyadh, AlUla & Jeddah",
    rating: 4.6,
    reviewCount: 19,
    duration: "6 Days / 5 Nights",
    tourType: "Heritage & Leisure",
    groupSize: "Up to 20 people",
    startingPriceINR: 68000,
    overview: "Explore modern Riyadh, the ancient rock-cut tombs of AlUla, and historic Al-Balad along the Red Sea in Jeddah.",
    itinerary: [
      { day: 1, title: "Arrival Riyadh", details: "Kingdom Centre Sky Bridge and Boulevard City." },
      { day: 2, title: "Diriyah Heritage Tour", details: "At-Turaif UNESCO site and local dining." },
      { day: 3, title: "Flight to AlUla", details: "Elephant Rock & Hegra heritage tour." },
      { day: 4, title: "Jeddah Corniche & Al-Balad", details: "Red Sea waterfront and historic old town." },
    ],
    included: ["5 nights hotel stay", "Domestic flights", "Daily breakfast", "Guided excursions"],
    excluded: ["International airfare", "Saudi tourist visa fee"],
    offers: [
      { tier: "Standard", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 68000, details: "3-star stays, shared tours" },
      { tier: "Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 84000, details: "4-star stays, private guide" },
      { tier: "Super Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 112000, details: "5-star desert resorts" },
    ],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    location: "Bhopal, Ujjain & Indore",
    rating: 4.7,
    reviewCount: 16,
    duration: "5 Days / 4 Nights",
    tourType: "Heritage & Pilgrimage",
    groupSize: "Up to 35 people",
    startingPriceINR: 14900,
    overview: "Heart of India circuit covering Sanchi Stupa, Bhopal lakes, Mahakaleshwar temple in Ujjain, and vibrant Indore.",
    itinerary: [
      { day: 1, title: "Bhopal Arrival", details: "Upper Lake, Van Vihar, and old city markets." },
      { day: 2, title: "Sanchi & Bhimbetka", details: "UNESCO heritage day trip." },
      { day: 3, title: "Ujjain Darshan", details: "Mahakaleshwar corridor & Ram Ghat evening aarti." },
      { day: 4, title: "Indore & Departure", details: "Rajwada Palace, Sarafa Bazaar, drop at airport." },
    ],
    included: ["4 nights hotel stay", "Daily breakfast", "AC coach / sedan", "Sightseeing"],
    excluded: ["Flights / train", "Monument tickets"],
    offers: [
      { tier: "Standard", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 14900, details: "3-star hotels, breakfast" },
      { tier: "Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 19500, details: "4-star hotels, breakfast + dinner" },
      { tier: "Super Deluxe", validFrom: "2026-12-01", validTill: "2027-03-31", priceINR: 25900, details: "Heritage boutique properties" },
    ],
  },
];

export const OTB_COUNTRIES = [
  { slug: "uae", label: "UAE" },
  { slug: "qatar", label: "Qatar" },
  { slug: "oman", label: "Oman" },
  { slug: "bahrain", label: "Bahrain" },
  { slug: "kuwait", label: "Kuwait" },
];

export const OTB_RATES: OtbRate[] = [
  { id: "OTB-1", countrySlug: "uae", country: "UAE", airline: "Air India", costINR: 1200, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-2", countrySlug: "uae", country: "UAE", airline: "Air India Express", costINR: 950, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-3", countrySlug: "uae", country: "UAE", airline: "Air Arabia", costINR: 1100, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-4", countrySlug: "uae", country: "UAE", airline: "SpiceJet", costINR: 1050, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-5", countrySlug: "uae", country: "UAE", airline: "IndiGo", costINR: 1000, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-6", countrySlug: "qatar", country: "Qatar", airline: "IndiGo / Air India Express", costINR: 1100, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-7", countrySlug: "oman", country: "Oman", airline: "SalamAir / Oman Air", costINR: 1150, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-8", countrySlug: "bahrain", country: "Bahrain", airline: "Gulf Air / Air India Express", costINR: 1250, contactPerson: "Flytech OTB Desk" },
  { id: "OTB-9", countrySlug: "kuwait", country: "Kuwait", airline: "Jazeera / Kuwait Airways", costINR: 1300, contactPerson: "Flytech OTB Desk" },
];

export const ATTESTATION_CATEGORIES = [
  { slug: "apostille", label: "Apostille" },
  { slug: "saudi", label: "Saudi" },
  { slug: "uae", label: "UAE" },
  { slug: "kuwait", label: "Kuwait" },
  { slug: "bahrain", label: "Bahrain" },
  { slug: "qatar", label: "Qatar" },
  { slug: "emigration", label: "Emigration" },
];

export const STAMPING_CATEGORIES = [
  { slug: "kuwait-visa-stamping", label: "Kuwait Visa Stamping" },
  { slug: "saudi-arabia", label: "Saudi Arabia" },
];

export const DOCUMENT_SERVICE_RATES: DocumentServiceRate[] = [
  {
    id: "ATT-1",
    service: "attestation",
    categorySlug: "apostille",
    categoryLabel: "Apostille",
    country: "Apostille",
    description: "Education Certificates (Degree / Diploma)",
    processingTime: "5–7 Working Days",
    costINR: 3800,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-2",
    service: "attestation",
    categorySlug: "apostille",
    categoryLabel: "Apostille",
    country: "Apostille",
    description: "Marriage / Birth Certificates",
    processingTime: "4–6 Working Days",
    costINR: 3500,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-3",
    service: "attestation",
    categorySlug: "uae",
    categoryLabel: "UAE",
    country: "UAE",
    description: "UAE Embassy + MOFA Education Certificate",
    processingTime: "10–12 Working Days",
    costINR: 7200,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-4",
    service: "attestation",
    categorySlug: "saudi",
    categoryLabel: "Saudi",
    country: "Saudi Arabia",
    description: "Saudi Culture & Embassy Attestation",
    processingTime: "12–15 Working Days",
    costINR: 8500,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-5",
    service: "attestation",
    categorySlug: "kuwait",
    categoryLabel: "Kuwait",
    country: "Kuwait",
    description: "Kuwait Embassy Commercial / Personal Doc",
    processingTime: "10–14 Working Days",
    costINR: 7900,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-6",
    service: "attestation",
    categorySlug: "bahrain",
    categoryLabel: "Bahrain",
    country: "Bahrain",
    description: "Bahrain Embassy Apostille & Seal",
    processingTime: "8–10 Working Days",
    costINR: 6400,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-7",
    service: "attestation",
    categorySlug: "qatar",
    categoryLabel: "Qatar",
    country: "Qatar",
    description: "Qatar Embassy HRD + MEA Attestation",
    processingTime: "10–14 Working Days",
    costINR: 7600,
    contactPerson: "Flytech Attestation Desk",
  },
  {
    id: "ATT-8",
    service: "attestation",
    categorySlug: "emigration",
    categoryLabel: "Emigration",
    country: "India",
    description: "ECR / ECNR Emigration Clearance Assistance",
    processingTime: "2–4 Working Days",
    costINR: 1800,
    contactPerson: "Flytech Emigration Desk",
  },
  {
    id: "STP-1",
    service: "stamping",
    categorySlug: "kuwait-visa-stamping",
    categoryLabel: "Kuwait Visa Stamping",
    country: "Kuwait",
    description: "Normal Processing (Employment / Family Visa)",
    processingTime: "20–25 Working Days",
    costINR: 9500,
    contactPerson: "Flytech Stamping Desk",
  },
  {
    id: "STP-2",
    service: "stamping",
    categorySlug: "saudi-arabia",
    categoryLabel: "Saudi Arabia",
    country: "Saudi Arabia",
    description: "Saudi Work / Visit Visa Stamping",
    processingTime: "12–18 Working Days",
    costINR: 11200,
    contactPerson: "Flytech Stamping Desk",
  },
];
