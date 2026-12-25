// Flytech TravelERP — Deterministic Fictional B2B Flight Inventory Dataset
// 240+ realistic future-dated entries (base date: 2026-12-25) for frontend UX testing.
// Clearly separated from live production GDS/airline data.
// SECURITY: Never exposes internal purchase costs, profit margins, or blocked PNR numbers.

export type FareType = "NUMERIC" | "SPECIAL" | "ON_REQUEST";
export type FlightCategory = "international" | "domestic" | "hajj" | "umrah";

export interface FlightInventoryItem {
  id: string; // Unique inventory batch ID (allows identical flight+date with different fare/baggage/seats)
  originCode: string;
  originCity: string;
  originAirportName: string;
  destinationCode: string;
  destinationCity: string;
  destinationAirportName: string;
  destinationCountry: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  travelDate: string; // YYYY-MM-DD
  depTime: string; // HH:MM (24h)
  arrTime: string; // HH:MM (24h)
  duration: string; // e.g., "3h 55m"
  checkinBaggage: string; // e.g., "30 KG"
  cabinBaggage: string; // e.g., "7 KG"
  mealIncluded: boolean;
  fareType: FareType;
  fareINR: number; // Agent selling fare (0 only if ON_REQUEST)
  seatsAvailable: number; // 0 = Sold Out
  category: FlightCategory;
  isHotDeal?: boolean;
  inFiveDayWindow?: boolean;
}

export interface AirportMeta {
  code: string;
  city: string;
  country: string;
  name: string;
  accent: string; // CSS gradient for compact visual header
}

export const AIRPORT_MAP: Record<string, AirportMeta> = {
  AUH: { code: "AUH", city: "Abu Dhabi", country: "UAE", name: "Zayed International Airport", accent: "from-[#0B2C52] to-[#0284C7]" },
  KWI: { code: "KWI", city: "Kuwait", country: "Kuwait", name: "Kuwait International Airport", accent: "from-[#0F3A63] to-[#0E7490]" },
  COK: { code: "COK", city: "Cochin", country: "India", name: "Cochin International Airport", accent: "from-[#064E3B] to-[#0284C7]" },
  SHJ: { code: "SHJ", city: "Sharjah", country: "UAE", name: "Sharjah International Airport", accent: "from-[#081B33] to-[#0369A1]" },
  DXB: { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai International Airport", accent: "from-[#0B1E3B] to-[#0284C7]" },
  DMM: { code: "DMM", city: "Dammam", country: "Saudi Arabia", name: "King Fahd International Airport", accent: "from-[#1E293B] to-[#0B66A8]" },
  JED: { code: "JED", city: "Jeddah", country: "Saudi Arabia", name: "King Abdulaziz International Airport", accent: "from-[#064E3B] to-[#0B66A8]" },
  DOH: { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad International Airport", accent: "from-[#3B0764] to-[#0B66A8]" },
  CNN: { code: "CNN", city: "Kannur", country: "India", name: "Kannur International Airport", accent: "from-[#0F3A63] to-[#15803D]" },
  BAH: { code: "BAH", city: "Bahrain", country: "Bahrain", name: "Bahrain International Airport", accent: "from-[#7F1D1D] to-[#0B66A8]" },
  CCJ: { code: "CCJ", city: "Calicut", country: "India", name: "Calicut International Airport", accent: "from-[#081B33] to-[#0F766E]" },
  BOM: { code: "BOM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Maharaj Intl", accent: "from-[#1E3A8A] to-[#0284C7]" },
  BLR: { code: "BLR", city: "Bengaluru", country: "India", name: "Kempegowda International Airport", accent: "from-[#0F172A] to-[#0369A1]" },
  LKO: { code: "LKO", city: "Lucknow", country: "India", name: "Chaudhary Charan Singh Intl", accent: "from-[#1E293B] to-[#0E7490]" },
  MCT: { code: "MCT", city: "Muscat", country: "Oman", name: "Muscat International Airport", accent: "from-[#0F3A63] to-[#047857]" },
  KUL: { code: "KUL", city: "Kuala Lumpur", country: "Malaysia", name: "Kuala Lumpur International Airport", accent: "from-[#172554] to-[#0284C7]" },
  RKT: { code: "RKT", city: "Ras Al Khaimah", country: "UAE", name: "Ras Al Khaimah Intl Airport", accent: "from-[#0C4A6E] to-[#0284C7]" },
  IXE: { code: "IXE", city: "Mangalore", country: "India", name: "Mangaluru International Airport", accent: "from-[#082F49] to-[#0D9488]" },
  RUH: { code: "RUH", city: "Riyadh", country: "Saudi Arabia", name: "King Khalid International Airport", accent: "from-[#14532D] to-[#0B66A8]" },
  VNS: { code: "VNS", city: "Varanasi", country: "India", name: "Lal Bahadur Shastri Airport", accent: "from-[#431407] to-[#0B66A8]" },
  FJR: { code: "FJR", city: "Fujairah", country: "UAE", name: "Fujairah International Airport", accent: "from-[#1E293B] to-[#0369A1]" },
  AAN: { code: "AAN", city: "Al Ain", country: "UAE", name: "Al Ain International Airport", accent: "from-[#0C4A6E] to-[#0369A1]" },
  DMK: { code: "DMK", city: "Bangkok", country: "Thailand", name: "Don Mueang International Airport", accent: "from-[#1E1B4B] to-[#0284C7]" },
  DEL: { code: "DEL", city: "Delhi", country: "India", name: "Indira Gandhi International Airport", accent: "from-[#081B33] to-[#2563EB]" },
  MAA: { code: "MAA", city: "Chennai", country: "India", name: "Chennai International Airport", accent: "from-[#0F3A63] to-[#0284C7]" },
  TRV: { code: "TRV", city: "Trivandrum", country: "India", name: "Thiruvananthapuram Intl Airport", accent: "from-[#065F46] to-[#0B66A8]" },
};

const AIRLINES = [
  { code: "IX", name: "Air India Express" },
  { code: "G9", name: "Air Arabia" },
  { code: "SV", name: "Saudia" },
  { code: "XY", name: "flynas" },
  { code: "OV", name: "SalamAir" },
  { code: "GF", name: "Gulf Air" },
  { code: "WY", name: "Oman Air" },
  { code: "6E", name: "IndiGo" },
  { code: "FZ", name: "flydubai" },
  { code: "EK", name: "Emirates" },
  { code: "QR", name: "Qatar Airways" },
  { code: "J9", name: "Jazeera Airways" },
  { code: "AK", name: "AirAsia" },
  { code: "EY", name: "Etihad Airways" },
];

// Deterministic date generator relative to 2026-12-26
function addDays(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

const BASE_DATE = "2026-12-26";

// Seeded PRNG for deterministic, reproducible inventory across SSR and CSR
function createRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

interface RouteSeed {
  origin: string;
  dest: string;
  category: FlightCategory;
  airlines: string[];
  baseFare: number;
  depTimes: string[];
  arrTimes: string[];
  duration: string;
  baggages: { check: string; cabin: string; meal: boolean }[];
  count: number;
  hotDeal?: boolean;
}

const ROUTE_SEEDS: RouteSeed[] = [
  // Flagship Sharjah (SHJ) routes from ALL 5 Kerala/South hubs
  {
    origin: "COK", dest: "SHJ", category: "international", airlines: ["G9", "IX"], baseFare: 16800,
    depTimes: ["03:45", "10:10", "21:30"], arrTimes: ["06:30", "13:00", "00:20"], duration: "4h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: true }, { check: "20 KG", cabin: "7 KG", meal: false }],
    count: 14, hotDeal: true,
  },
  {
    origin: "CCJ", dest: "SHJ", category: "international", airlines: ["G9", "IX", "6E"], baseFare: 15900,
    depTimes: ["04:15", "11:20", "19:45"], arrTimes: ["06:55", "14:00", "22:30"], duration: "4h 10m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 12, hotDeal: true,
  },
  {
    origin: "CNN", dest: "SHJ", category: "international", airlines: ["G9", "IX"], baseFare: 16200,
    depTimes: ["02:30", "14:15"], arrTimes: ["05:05", "16:50"], duration: "4h 05m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: true }],
    count: 10,
  },
  {
    origin: "IXE", dest: "SHJ", category: "international", airlines: ["IX", "G9"], baseFare: 17100,
    depTimes: ["08:40", "22:10"], arrTimes: ["11:10", "00:45"], duration: "4h 00m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: false }],
    count: 8,
  },
  {
    origin: "TRV", dest: "SHJ", category: "international", airlines: ["G9", "IX"], baseFare: 17600,
    depTimes: ["05:10", "17:25"], arrTimes: ["08:05", "20:20"], duration: "4h 25m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "35 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },

  // Dubai (DXB)
  {
    origin: "COK", dest: "DXB", category: "international", airlines: ["IX", "FZ", "EK", "6E"], baseFare: 21500,
    depTimes: ["08:05", "18:05", "23:40"], arrTimes: ["11:05", "21:05", "02:35"], duration: "4h 30m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: true }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 14, hotDeal: true,
  },
  {
    origin: "CCJ", dest: "DXB", category: "international", airlines: ["IX", "FZ", "6E"], baseFare: 20400,
    depTimes: ["06:20", "15:10", "22:00"], arrTimes: ["09:10", "18:00", "00:50"], duration: "4h 20m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 10,
  },
  {
    origin: "IXE", dest: "DXB", category: "international", airlines: ["IX", "6E"], baseFare: 22900,
    depTimes: ["23:10", "10:15"], arrTimes: ["01:45", "12:50"], duration: "4h 05m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 8,
  },
  {
    origin: "TRV", dest: "DXB", category: "international", airlines: ["IX", "EK"], baseFare: 23800,
    depTimes: ["04:20", "19:30"], arrTimes: ["07:15", "22:25"], duration: "4h 25m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }, { check: "20 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },

  // Dammam (DMM)
  {
    origin: "CCJ", dest: "DMM", category: "international", airlines: ["XY", "SV", "OV"], baseFare: 24500,
    depTimes: ["04:05", "09:45", "13:55"], arrTimes: ["10:40", "13:00", "16:15"], duration: "5h 05m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: true }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 12, hotDeal: true,
  },
  {
    origin: "COK", dest: "DMM", category: "international", airlines: ["IX", "SV", "OV"], baseFare: 25200,
    depTimes: ["05:30", "16:40"], arrTimes: ["08:50", "20:00"], duration: "5h 10m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "DEL", dest: "DMM", category: "international", airlines: ["SV", "6E"], baseFare: 22800,
    depTimes: ["06:15", "20:10"], arrTimes: ["09:05", "23:00"], duration: "4h 50m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },

  // Abu Dhabi (AUH)
  {
    origin: "COK", dest: "AUH", category: "international", airlines: ["EY", "IX", "6E"], baseFare: 18400,
    depTimes: ["04:10", "13:30"], arrTimes: ["07:05", "16:25"], duration: "4h 25m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "35 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "CNN", dest: "AUH", category: "international", airlines: ["IX", "6E"], baseFare: 17900,
    depTimes: ["01:55", "15:20"], arrTimes: ["04:30", "17:55"], duration: "4h 05m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },
  {
    origin: "CCJ", dest: "AUH", category: "international", airlines: ["IX", "EY"], baseFare: 18200,
    depTimes: ["07:45", "20:15"], arrTimes: ["10:30", "23:00"], duration: "4h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },

  // Doha (DOH)
  {
    origin: "COK", dest: "DOH", category: "international", airlines: ["QR", "IX", "6E"], baseFare: 21200,
    depTimes: ["03:20", "14:40"], arrTimes: ["05:40", "17:00"], duration: "4h 20m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }, { check: "25 KG", cabin: "7 KG", meal: false }],
    count: 8,
  },
  {
    origin: "CCJ", dest: "DOH", category: "international", airlines: ["IX", "QR"], baseFare: 20500,
    depTimes: ["09:10", "21:50"], arrTimes: ["11:25", "00:05"], duration: "4h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },

  // Kuwait (KWI)
  {
    origin: "COK", dest: "KWI", category: "international", airlines: ["J9", "IX"], baseFare: 23400,
    depTimes: ["02:15", "18:30"], arrTimes: ["05:00", "21:15"], duration: "5h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "40 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },
  {
    origin: "IXE", dest: "KWI", category: "international", airlines: ["IX"], baseFare: 24100,
    depTimes: ["07:05"], arrTimes: ["09:50"], duration: "5h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 4,
  },

  // Bahrain (BAH)
  {
    origin: "COK", dest: "BAH", category: "international", airlines: ["GF", "IX"], baseFare: 22500,
    depTimes: ["04:50", "19:10"], arrTimes: ["07:20", "21:40"], duration: "5h 00m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },
  {
    origin: "CCJ", dest: "BAH", category: "international", airlines: ["IX", "GF"], baseFare: 21900,
    depTimes: ["12:15"], arrTimes: ["14:40"], duration: "4h 55m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 5,
  },

  // Muscat (MCT)
  {
    origin: "CCJ", dest: "MCT", category: "international", airlines: ["OV", "WY", "IX"], baseFare: 14800,
    depTimes: ["05:40", "17:15"], arrTimes: ["07:50", "19:25"], duration: "3h 40m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "COK", dest: "MCT", category: "international", airlines: ["WY", "OV"], baseFare: 15200,
    depTimes: ["09:30", "22:45"], arrTimes: ["11:50", "01:05"], duration: "3h 50m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },

  // Jeddah (JED) — Regular & Umrah
  {
    origin: "CCJ", dest: "JED", category: "international", airlines: ["SV", "XY", "IX"], baseFare: 34500,
    depTimes: ["03:15", "16:20"], arrTimes: ["07:45", "20:50"], duration: "6h 00m",
    baggages: [{ check: "40 KG", cabin: "7 KG", meal: true }, { check: "30 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "COK", dest: "JED", category: "umrah", airlines: ["SV", "6E"], baseFare: 38900,
    depTimes: ["04:40", "18:10"], arrTimes: ["09:10", "22:40"], duration: "6h 00m",
    baggages: [{ check: "40 KG", cabin: "7 KG", meal: true }],
    count: 8, hotDeal: true,
  },

  // Riyadh (RUH)
  {
    origin: "CCJ", dest: "RUH", category: "international", airlines: ["SV", "XY"], baseFare: 29400,
    depTimes: ["05:50", "20:30"], arrTimes: ["09:10", "23:50"], duration: "5h 20m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 6,
  },

  // Kuala Lumpur (KUL) & Bangkok (DMK)
  {
    origin: "COK", dest: "KUL", category: "international", airlines: ["AK"], baseFare: 12900,
    depTimes: ["00:40", "11:15"], arrTimes: ["07:10", "17:45"], duration: "4h 00m",
    baggages: [{ check: "20 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "CCJ", dest: "KUL", category: "international", airlines: ["AK"], baseFare: 13600,
    depTimes: ["22:55"], arrTimes: ["05:35"], duration: "4h 10m",
    baggages: [{ check: "20 KG", cabin: "7 KG", meal: false }],
    count: 4,
  },
  {
    origin: "COK", dest: "DMK", category: "international", airlines: ["AK", "6E"], baseFare: 11800,
    depTimes: ["01:20", "13:50"], arrTimes: ["06:40", "19:10"], duration: "3h 50m",
    baggages: [{ check: "20 KG", cabin: "7 KG", meal: false }, { check: "30 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },

  // Return sectors to Indian hubs (gives counts for COK, CCJ, CNN, BOM, DEL, BLR, LKO, IXE, VNS)
  {
    origin: "DXB", dest: "COK", category: "international", airlines: ["IX", "EK", "FZ"], baseFare: 19200,
    depTimes: ["09:40", "21:15"], arrTimes: ["15:10", "02:45"], duration: "4h 00m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },
  {
    origin: "SHJ", dest: "CCJ", category: "international", airlines: ["G9", "IX"], baseFare: 14900,
    depTimes: ["11:10", "22:40"], arrTimes: ["16:35", "04:05"], duration: "3h 55m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },
  {
    origin: "SHJ", dest: "CNN", category: "international", airlines: ["G9", "IX"], baseFare: 15200,
    depTimes: ["14:00"], arrTimes: ["19:20"], duration: "3h 50m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 4,
  },
  {
    origin: "DXB", dest: "BOM", category: "international", airlines: ["IX", "6E", "EK"], baseFare: 16500,
    depTimes: ["08:30", "19:50"], arrTimes: ["13:15", "00:35"], duration: "3h 15m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 4,
  },
  {
    origin: "AUH", dest: "BLR", category: "international", airlines: ["EY", "6E"], baseFare: 19800,
    depTimes: ["02:45", "14:20"], arrTimes: ["08:15", "19:50"], duration: "4h 00m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 4,
  },
  {
    origin: "DXB", dest: "DEL", category: "international", airlines: ["EK", "6E"], baseFare: 17400,
    depTimes: ["10:00"], arrTimes: ["14:55"], duration: "3h 25m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: true }],
    count: 4,
  },
  {
    origin: "AUH", dest: "LKO", category: "international", airlines: ["IX", "6E"], baseFare: 18100,
    depTimes: ["22:15"], arrTimes: ["03:45"], duration: "4h 00m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 4,
  },
  {
    origin: "JED", dest: "IXE", category: "international", airlines: ["IX"], baseFare: 31200,
    depTimes: ["11:20"], arrTimes: ["19:30"], duration: "5h 40m",
    baggages: [{ check: "40 KG", cabin: "7 KG", meal: true }],
    count: 3,
  },
  {
    origin: "SHJ", dest: "VNS", category: "international", airlines: ["IX"], baseFare: 17500,
    depTimes: ["09:40"], arrTimes: ["15:20"], duration: "4h 10m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 3,
  },
  {
    origin: "CCJ", dest: "RKT", category: "international", airlines: ["IX"], baseFare: 16400,
    depTimes: ["16:15"], arrTimes: ["18:55"], duration: "4h 10m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 3,
  },
  {
    origin: "CNN", dest: "FJR", category: "international", airlines: ["IX"], baseFare: 16900,
    depTimes: ["06:00"], arrTimes: ["08:35"], duration: "4h 05m",
    baggages: [{ check: "30 KG", cabin: "7 KG", meal: false }],
    count: 2,
  },
  // Note: AAN intentionally left with 0 rows to demonstrate clean empty-state handling!

  // Domestic Indian sectors
  {
    origin: "IXE", dest: "BOM", category: "domestic", airlines: ["IX", "6E"], baseFare: 4850,
    depTimes: ["08:15", "15:10", "20:40"], arrTimes: ["09:55", "16:55", "22:20"], duration: "1h 45m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }, { check: "20 KG", cabin: "7 KG", meal: true }],
    count: 8,
  },
  {
    origin: "CCJ", dest: "DEL", category: "domestic", airlines: ["6E", "IX"], baseFare: 6450,
    depTimes: ["07:20", "16:05"], arrTimes: ["10:35", "19:20"], duration: "3h 15m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },
  {
    origin: "COK", dest: "BOM", category: "domestic", airlines: ["6E", "IX"], baseFare: 4950,
    depTimes: ["06:30", "18:45"], arrTimes: ["08:35", "20:50"], duration: "2h 05m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }],
    count: 6,
  },
  {
    origin: "COK", dest: "MAA", category: "domestic", airlines: ["6E"], baseFare: 3450,
    depTimes: ["09:10", "19:30"], arrTimes: ["10:30", "20:50"], duration: "1h 20m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }],
    count: 5,
  },
  {
    origin: "DEL", dest: "CCJ", category: "domestic", airlines: ["6E", "IX"], baseFare: 6850,
    depTimes: ["11:15", "21:00"], arrTimes: ["14:30", "00:15"], duration: "3h 15m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }],
    count: 4,
  },
  {
    origin: "MAA", dest: "IXE", category: "domestic", airlines: ["6E"], baseFare: 3950,
    depTimes: ["13:20"], arrTimes: ["14:40"], duration: "1h 20m",
    baggages: [{ check: "15 KG", cabin: "7 KG", meal: false }],
    count: 3,
  },
];

function buildInventory(): FlightInventoryItem[] {
  const rng = createRng(20261225);
  const items: FlightInventoryItem[] = [];
  let seq = 1001;

  for (const seed of ROUTE_SEEDS) {
    const origin = AIRPORT_MAP[seed.origin];
    const dest = AIRPORT_MAP[seed.dest];
    if (!origin || !dest) continue;

    for (let i = 0; i < seed.count; i++) {
      const dayOffset = Math.floor((i / Math.max(1, seed.count - 1)) * 11); // Spread across next 12 days
      const travelDate = addDays(BASE_DATE, dayOffset);
      const airlineCode = seed.airlines[i % seed.airlines.length];
      const airline = AIRLINES.find((a) => a.code === airlineCode)?.name ?? airlineCode;
      const timeIdx = i % seed.depTimes.length;
      const bag = seed.baggages[i % seed.baggages.length];

      const variance = Math.round((rng() * 0.28 - 0.06) * seed.baseFare / 100) * 100;
      const fareINR = Math.max(2900, seed.baseFare + variance);

      // Include realistic seat availability: plenty, limited (1-2), and occasional sold-out (0)
      const rSeat = rng();
      const seatsAvailable = rSeat < 0.08 ? 0 : rSeat < 0.26 ? 1 : rSeat < 0.45 ? 2 : Math.floor(rng() * 14) + 3;

      const isSpecialDomestic = seed.category === "domestic" && i === 0 && seed.dest === "BOM";
      const flightNumNum = 300 + ((seq * 7) % 680);

      items.push({
        id: `INV-${seq++}`,
        originCode: origin.code,
        originCity: origin.city,
        originAirportName: origin.name,
        destinationCode: dest.code,
        destinationCity: dest.city,
        destinationAirportName: dest.name,
        destinationCountry: dest.country,
        airline,
        airlineCode,
        flightNumber: `${airlineCode} ${flightNumNum}`,
        travelDate,
        depTime: seed.depTimes[timeIdx],
        arrTime: seed.arrTimes[timeIdx],
        duration: seed.duration,
        checkinBaggage: bag.check,
        cabinBaggage: bag.cabin,
        mealIncluded: bag.meal,
        fareType: isSpecialDomestic ? "SPECIAL" : "NUMERIC",
        fareINR: isSpecialDomestic ? fareINR : fareINR,
        seatsAvailable,
        category: seed.category,
        isHotDeal: seed.hotDeal && i < 2,
        inFiveDayWindow: dayOffset <= 4 && seed.category === "international",
      });
    }
  }

  // Explicitly add duplicate flight+date entries with DIFFERENT fares, baggage & seat counts
  // so agents & QA clearly see that identical flight+date batches are NEVER merged.
  items.unshift(
    {
      id: "INV-BATCH-SHJ-A",
      originCode: "COK",
      originCity: "Cochin",
      originAirportName: "Cochin International Airport",
      destinationCode: "SHJ",
      destinationCity: "Sharjah",
      destinationAirportName: "Sharjah International Airport",
      destinationCountry: "UAE",
      airline: "Air Arabia",
      airlineCode: "G9",
      flightNumber: "G9 427",
      travelDate: "2026-12-27",
      depTime: "10:10",
      arrTime: "13:00",
      duration: "4h 20m",
      checkinBaggage: "30 KG",
      cabinBaggage: "7 KG",
      mealIncluded: false,
      fareType: "NUMERIC",
      fareINR: 16900,
      seatsAvailable: 6,
      category: "international",
      isHotDeal: true,
      inFiveDayWindow: true,
    },
    {
      id: "INV-BATCH-SHJ-B",
      originCode: "COK",
      originCity: "Cochin",
      originAirportName: "Cochin International Airport",
      destinationCode: "SHJ",
      destinationCity: "Sharjah",
      destinationAirportName: "Sharjah International Airport",
      destinationCountry: "UAE",
      airline: "Air Arabia",
      airlineCode: "G9",
      flightNumber: "G9 427",
      travelDate: "2026-12-27",
      depTime: "10:10",
      arrTime: "13:00",
      duration: "4h 20m",
      checkinBaggage: "40 KG",
      cabinBaggage: "7 KG",
      mealIncluded: true,
      fareType: "NUMERIC",
      fareINR: 18450,
      seatsAvailable: 2,
      category: "international",
      inFiveDayWindow: true,
    },
    {
      id: "INV-BATCH-DMM-A",
      originCode: "CCJ",
      originCity: "Calicut",
      originAirportName: "Calicut International Airport",
      destinationCode: "DMM",
      destinationCity: "Dammam",
      destinationAirportName: "King Fahd International Airport",
      destinationCountry: "Saudi Arabia",
      airline: "flynas",
      airlineCode: "XY",
      flightNumber: "XY 332",
      travelDate: "2026-12-28",
      depTime: "13:55",
      arrTime: "16:15",
      duration: "4h 50m",
      checkinBaggage: "30 KG",
      cabinBaggage: "7 KG",
      mealIncluded: false,
      fareType: "NUMERIC",
      fareINR: 25900,
      seatsAvailable: 1,
      category: "international",
      isHotDeal: true,
      inFiveDayWindow: true,
    },
    {
      id: "INV-BATCH-DMM-B",
      originCode: "CCJ",
      originCity: "Calicut",
      originAirportName: "Calicut International Airport",
      destinationCode: "DMM",
      destinationCity: "Dammam",
      destinationAirportName: "King Fahd International Airport",
      destinationCountry: "Saudi Arabia",
      airline: "flynas",
      airlineCode: "XY",
      flightNumber: "XY 332",
      travelDate: "2026-12-28",
      depTime: "13:55",
      arrTime: "16:15",
      duration: "4h 50m",
      checkinBaggage: "40 KG",
      cabinBaggage: "7 KG",
      mealIncluded: true,
      fareType: "NUMERIC",
      fareINR: 27400,
      seatsAvailable: 5,
      category: "international",
      inFiveDayWindow: true,
    }
  );

  return items;
}

export const FLIGHT_INVENTORY: FlightInventoryItem[] = buildInventory();

export function getDestinationStats(destCode: string, category?: FlightCategory) {
  const rows = FLIGHT_INVENTORY.filter(
    (f) =>
      f.destinationCode === destCode &&
      (category ? f.category === category : true) &&
      f.seatsAvailable > 0
  );
  const totalFlights = rows.length;
  const startingFare =
    rows.length > 0 ? Math.min(...rows.map((r) => r.fareINR)) : null;
  const originCount = new Set(rows.map((r) => r.originCode)).size;
  return { totalFlights, startingFare, originCount };
}
