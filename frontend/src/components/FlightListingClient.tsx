"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Filter,
  Plane,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { FlightInventoryItem } from "@/lib/flight-inventory";
import { formatDateShort, formatINR } from "@/lib/format";
import { FlightRow } from "./FlightRow";

type SortKey =
  | "fare-asc"
  | "fare-desc"
  | "dep-asc"
  | "dep-desc"
  | "date-asc"
  | "seats-desc";

interface FlightListingClientProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  flights: FlightInventoryItem[];
  groupByRoute?: boolean;
  datePosition?: "left" | "middle";
}

function getDayShort(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dt.getUTCDay()];
}

function parseBagKg(bag: string): number {
  const match = bag.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function depHour(time: string): number {
  return Number(time.split(":")[0] ?? 0);
}

export function FlightListingClient({
  title,
  highlight,
  subtitle,
  flights,
  groupByRoute = true,
  datePosition = "left",
}: FlightListingClientProps) {
  const dateScrollRef = useRef<HTMLDivElement>(null);

  // Filter states
  const [selectedDate, setSelectedDate] = useState<string>("ALL");
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [minSeats, setMinSeats] = useState<number>(0);
  const [minBaggage, setMinBaggage] = useState<number>(0);
  const [timeSlot, setTimeSlot] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("date-asc");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [collapsedRoutes, setCollapsedRoutes] = useState<Record<string, boolean>>({});

  // Derived filter options from available inventory
  const availableOrigins = useMemo(() => {
    const map = new Map<string, string>();
    flights.forEach((f) => map.set(f.originCode, f.originCity));
    return Array.from(map.entries()).map(([code, city]) => ({ code, city }));
  }, [flights]);

  const availableAirlines = useMemo(() => {
    const map = new Map<string, string>();
    flights.forEach((f) => map.set(f.airlineCode, f.airline));
    return Array.from(map.entries()).map(([code, name]) => ({ code, name }));
  }, [flights]);

  const absoluteMaxFare = useMemo(() => {
    if (flights.length === 0) return 50000;
    return Math.ceil(Math.max(...flights.map((f) => f.fareINR)) / 1000) * 1000;
  }, [flights]);

  const effectiveMaxPrice = Math.min(maxPrice, absoluteMaxFare);

  // Date-wise fare calendar items (lowest available fare per date)
  const calendarDates = useMemo(() => {
    const map = new Map<string, { minFare: number | null; count: number }>();
    flights.forEach((f) => {
      const prev = map.get(f.travelDate) ?? { minFare: null, count: 0 };
      const count = prev.count + 1;
      const minFare =
        f.seatsAvailable > 0
          ? prev.minFare === null
            ? f.fareINR
            : Math.min(prev.minFare, f.fareINR)
          : prev.minFare;
      map.set(f.travelDate, { minFare, count });
    });
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, info]) => ({ date, ...info }));
  }, [flights]);

  const toggleOrigin = (code: string) =>
    setSelectedOrigins((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );

  const toggleAirline = (code: string) =>
    setSelectedAirlines((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );

  const clearAllFilters = () => {
    setSelectedDate("ALL");
    setSelectedOrigins([]);
    setSelectedAirlines([]);
    setDateFrom("");
    setDateTo("");
    setMaxPrice(absoluteMaxFare);
    setMinSeats(0);
    setMinBaggage(0);
    setTimeSlot("ALL");
  };

  const activeFilterCount =
    (selectedDate !== "ALL" ? 1 : 0) +
    selectedOrigins.length +
    selectedAirlines.length +
    (dateFrom ? 1 : 0) +
    (dateTo ? 1 : 0) +
    (effectiveMaxPrice < absoluteMaxFare ? 1 : 0) +
    (minSeats > 0 ? 1 : 0) +
    (minBaggage > 0 ? 1 : 0) +
    (timeSlot !== "ALL" ? 1 : 0);

  // Apply all filters & sorting
  const filteredFlights = useMemo(() => {
    const out = flights.filter((f) => {
      if (selectedDate !== "ALL" && f.travelDate !== selectedDate) return false;
      if (selectedOrigins.length > 0 && !selectedOrigins.includes(f.originCode)) return false;
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(f.airlineCode)) return false;
      if (dateFrom && f.travelDate < dateFrom) return false;
      if (dateTo && f.travelDate > dateTo) return false;
      if (f.fareINR > effectiveMaxPrice) return false;
      if (f.seatsAvailable < minSeats) return false;
      if (parseBagKg(f.checkinBaggage) < minBaggage) return false;
      if (timeSlot !== "ALL") {
        const h = depHour(f.depTime);
        if (timeSlot === "early" && !(h >= 0 && h < 6)) return false;
        if (timeSlot === "morning" && !(h >= 6 && h < 12)) return false;
        if (timeSlot === "afternoon" && !(h >= 12 && h < 18)) return false;
        if (timeSlot === "evening" && !(h >= 18 && h < 24)) return false;
      }
      return true;
    });

    return out.sort((a, b) => {
      switch (sortBy) {
        case "fare-asc":
          return a.fareINR - b.fareINR;
        case "fare-desc":
          return b.fareINR - a.fareINR;
        case "dep-asc":
          return a.depTime.localeCompare(b.depTime);
        case "dep-desc":
          return b.depTime.localeCompare(a.depTime);
        case "seats-desc":
          return b.seatsAvailable - a.seatsAvailable;
        case "date-asc":
        default:
          return a.travelDate.localeCompare(b.travelDate) || a.fareINR - b.fareINR;
      }
    });
  }, [
    flights,
    selectedDate,
    selectedOrigins,
    selectedAirlines,
    dateFrom,
    dateTo,
    effectiveMaxPrice,
    minSeats,
    minBaggage,
    timeSlot,
    sortBy,
  ]);

  // Group by route (e.g., COK - SHJ) preserving every individual inventory row inside
  const routeGroups = useMemo(() => {
    if (!groupByRoute) {
      return [{ key: "ALL", label: `${title} ${highlight ?? ""}`.trim(), rows: filteredFlights }];
    }
    const map = new Map<string, { label: string; rows: FlightInventoryItem[] }>();
    filteredFlights.forEach((f) => {
      const key = `${f.originCode}-${f.destinationCode}`;
      const existing = map.get(key);
      if (existing) {
        existing.rows.push(f);
      } else {
        map.set(key, {
          label: `${f.originCity} (${f.originCode}) → ${f.destinationCity} (${f.destinationCode})`,
          rows: [f],
        });
      }
    });
    return Array.from(map.entries()).map(([key, v]) => ({ key, ...v }));
  }, [filteredFlights, groupByRoute, title, highlight]);

  const scrollCalendar = (dir: "left" | "right") => {
    dateScrollRef.current?.scrollBy({
      left: dir === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  const toggleRoute = (key: string) =>
    setCollapsedRoutes((prev) => ({ ...prev, [key]: !prev[key] }));

  const filterPanelContent = (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
        <div className="flex items-center gap-1.5 font-heading font-bold text-sm text-[#081B33]">
          <SlidersHorizontal className="w-4 h-4 text-[#0B66A8]" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#0B66A8] text-white text-[10px]">
              {activeFilterCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={clearAllFilters}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B66A8] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Clear all
        </button>
      </div>

      {/* Departure Airport */}
      {availableOrigins.length > 1 && (
        <div>
          <div className="font-semibold text-[#081B33] mb-2">Departure Airport</div>
          <div className="space-y-1.5">
            {availableOrigins.map((o) => (
              <label key={o.code} className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={selectedOrigins.includes(o.code)}
                  onChange={() => toggleOrigin(o.code)}
                  className="rounded border-slate-300 text-[#0B66A8] focus:ring-[#0284C7]"
                />
                <span>
                  {o.city} <span className="text-slate-400">({o.code})</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Airline */}
      {availableAirlines.length > 0 && (
        <div>
          <div className="font-semibold text-[#081B33] mb-2">Airline</div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {availableAirlines.map((a) => (
              <label key={a.code} className="flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={selectedAirlines.includes(a.code)}
                  onChange={() => toggleAirline(a.code)}
                  className="rounded border-slate-300 text-[#0B66A8] focus:ring-[#0284C7]"
                />
                <span>{a.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Date Range */}
      <div>
        <div className="font-semibold text-[#081B33] mb-2">Travel Date Range</div>
        <div className="grid grid-cols-1 gap-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setSelectedDate("ALL");
            }}
            aria-label="From date"
            className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setSelectedDate("ALL");
            }}
            aria-label="To date"
            className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-semibold text-[#081B33]">Max Agent Fare</span>
          <span className="font-bold text-[#0B66A8] tabular-nums">
            {formatINR(effectiveMaxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={3000}
          max={Math.max(5000, absoluteMaxFare)}
          step={500}
          value={effectiveMaxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#0B66A8]"
        />
      </div>

      {/* Minimum Available Seats */}
      <div>
        <div className="font-semibold text-[#081B33] mb-2">Minimum Available Seats</div>
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 4, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setMinSeats(n)}
              className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer transition-colors ${
                minSeats === n
                  ? "bg-[#0B66A8] border-[#0B66A8] text-white"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {n === 0 ? "Any" : `${n}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Baggage Allowance */}
      <div>
        <div className="font-semibold text-[#081B33] mb-2">Check-in Baggage</div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Any", val: 0 },
            { label: "20+ KG", val: 20 },
            { label: "30+ KG", val: 30 },
            { label: "40+ KG", val: 40 },
          ].map((b) => (
            <button
              key={b.val}
              type="button"
              onClick={() => setMinBaggage(b.val)}
              className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer transition-colors ${
                minBaggage === b.val
                  ? "bg-[#0B66A8] border-[#0B66A8] text-white"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div>
        <div className="font-semibold text-[#081B33] mb-2">Departure Time</div>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { id: "ALL", label: "Any Time" },
            { id: "early", label: "00–06 Early" },
            { id: "morning", label: "06–12 Morn" },
            { id: "afternoon", label: "12–18 Aft" },
            { id: "evening", label: "18–24 Eve" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTimeSlot(t.id)}
              className={`px-2 py-1.5 rounded-md border font-medium text-[11px] cursor-pointer transition-colors ${
                timeSlot === t.id
                  ? "bg-[#0B66A8] border-[#0B66A8] text-white"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-3"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to All Destinations
      </Link>

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#081B33]">
            {title} {highlight && <span className="text-[#0284C7]">{highlight}</span>}
          </h1>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        <div className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 self-start sm:self-auto tabular-nums">
          {filteredFlights.length} matching {filteredFlights.length === 1 ? "flight" : "flights"}
        </div>
      </div>

      {/* Horizontal Date-Wise Fare Calendar */}
      {calendarDates.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-2.5 mb-5 shadow-sm flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollCalendar("left")}
            aria-label="Scroll dates left"
            className="hidden sm:flex p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={dateScrollRef}
            className="flex items-stretch gap-2 overflow-x-auto no-scrollbar flex-1 py-0.5"
          >
            <button
              type="button"
              onClick={() => setSelectedDate("ALL")}
              className={`px-3.5 py-2 rounded-lg border text-center shrink-0 transition-all cursor-pointer min-w-[82px] ${
                selectedDate === "ALL"
                  ? "bg-[#081B33] border-[#081B33] text-white shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0284C7]"
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider font-semibold opacity-80">
                View
              </div>
              <div className="text-xs font-bold mt-0.5">All Dates</div>
              <div className="text-[10px] opacity-75 mt-0.5 tabular-nums">
                {flights.length} rows
              </div>
            </button>

            {calendarDates.map((d) => {
              const parts = formatDateShort(d.date);
              const active = selectedDate === d.date;
              return (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => setSelectedDate(d.date)}
                  className={`px-3 py-1.5 rounded-lg border text-center shrink-0 transition-all cursor-pointer min-w-[86px] ${
                    active
                      ? "bg-[#0B66A8] border-[#0B66A8] text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:border-[#0284C7]"
                  }`}
                >
                  <div className="text-[10px] font-medium opacity-80">
                    {getDayShort(d.date)}
                  </div>
                  <div className="text-xs font-bold tabular-nums">
                    {parts.day} {parts.month}
                  </div>
                  <div
                    className={`text-[10px] font-semibold mt-0.5 tabular-nums ${
                      active ? "text-amber-200" : "text-emerald-700"
                    }`}
                  >
                    {d.minFare !== null ? formatINR(d.minFare) : "Sold Out"}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCalendar("right")}
            aria-label="Scroll dates right"
            className="hidden sm:flex p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar Filters + Flight Results */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block bg-white border border-slate-200 rounded-xl p-4 shadow-sm sticky top-[116px]">
          {filterPanelContent}
        </aside>

        {/* Results Column */}
        <div className="space-y-4 min-w-0">
          {/* Toolbar: Mobile Filter Trigger + Sort */}
          <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#081B33] hover:bg-slate-50"
            >
              <Filter className="w-3.5 h-3.5 text-[#0B66A8]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#0B66A8] text-white text-[10px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="text-xs text-slate-500 hidden sm:block">
              Separate inventory entries for the same flight &amp; date are kept distinct.
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="sort-select" className="text-xs text-slate-500 font-medium">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#081B33] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              >
                <option value="date-asc">Travel Date (Soonest)</option>
                <option value="fare-asc">Lowest Fare First</option>
                <option value="fare-desc">Highest Fare First</option>
                <option value="dep-asc">Earliest Departure First</option>
                <option value="dep-desc">Latest Departure First</option>
                <option value="seats-desc">Most Seats Available</option>
              </select>
            </div>
          </div>

          {/* Empty State */}
          {filteredFlights.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center space-y-3">
              <Plane className="w-8 h-8 text-slate-300 mx-auto" />
              <h2 className="font-heading font-bold text-base text-[#081B33]">
                No flights match your current filters
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {flights.length === 0
                  ? "No pre-allocated series fares are published for this destination right now. Contact the desk for ad-hoc live fares."
                  : "Try widening your price range, clearing the date filter, or resetting all filters."}
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-4 py-2 rounded-lg bg-[#0B66A8] text-white text-xs font-semibold hover:bg-[#0284C7]"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {routeGroups.map((group) => {
                const isCollapsed = Boolean(collapsedRoutes[group.key]);
                const availableRows = group.rows.filter((r) => r.seatsAvailable > 0);
                const startFare =
                  availableRows.length > 0
                    ? Math.min(...availableRows.map((r) => r.fareINR))
                    : null;

                return (
                  <section key={group.key} className="space-y-2.5">
                    {/* Collapsible Route Group Header */}
                    <button
                      type="button"
                      onClick={() => toggleRoute(group.key)}
                      className="w-full bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white px-4 py-2.5 rounded-xl flex items-center justify-between gap-3 shadow-sm cursor-pointer hover:brightness-105 transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Plane className="w-4 h-4 text-amber-300 shrink-0" />
                        <span className="font-heading font-bold text-sm truncate">
                          {group.label}
                        </span>
                        <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold tabular-nums shrink-0">
                          {group.rows.length} {group.rows.length === 1 ? "flight" : "flights"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        {startFare !== null && (
                          <span className="text-xs font-semibold text-amber-200 tabular-nums">
                            From {formatINR(startFare)}
                          </span>
                        )}
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {!isCollapsed && (
                      <div className="space-y-2.5">
                        {group.rows.map((flight) => (
                          <FlightRow
                            key={flight.id}
                            flight={flight}
                            datePosition={datePosition}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-900/50 backdrop-blur-[1px]">
          <div className="w-full max-w-xs bg-white h-full shadow-2xl flex flex-col">
            <div className="px-4 py-3 bg-[#081B33] text-white flex items-center justify-between">
              <span className="font-heading font-bold text-sm">Filter Flights</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1 rounded hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex-1 overflow-y-auto">{filterPanelContent}</div>
            <div className="p-3 border-t border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 rounded-lg bg-[#0B66A8] text-white text-xs font-semibold"
              >
                Show {filteredFlights.length} Matching Flights
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
