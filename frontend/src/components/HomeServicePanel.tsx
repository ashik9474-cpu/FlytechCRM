"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plane,
  Clock,
  Building2,
  FileBadge2,
  Stamp,
  FileCheck2,
  Search,
  ArrowRight,
  PlaneTakeoff,
  X,
} from "lucide-react";
import {
  ATTESTATION_CATEGORIES,
  DOMESTIC_AIRPORTS,
  INTERNATIONAL_AIRPORTS,
  OTB_COUNTRIES,
  STAMPING_CATEGORIES,
  VISA_COUNTRIES,
} from "@/lib/mock-data";
import {
  AIRPORT_MAP,
  FLIGHT_INVENTORY,
  getDestinationStats,
} from "@/lib/flight-inventory";
import { formatDateShort, formatINR } from "@/lib/format";
import { AirlineLogo } from "./AirlineLogo";
import { useBookingDrawer } from "./BookingDrawer";

type TabId =
  | "international"
  | "domestic"
  | "departures"
  | "umrah"
  | "visa"
  | "otb"
  | "attestation"
  | "stamping";

const TABS: {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "international", label: "Flights-International", icon: PlaneTakeoff },
  { id: "domestic", label: "Flights-Domestic", icon: Plane },
  { id: "departures", label: "Departures", icon: Clock },
  { id: "umrah", label: "Umrah", icon: Building2 },
  { id: "visa", label: "Visa", icon: FileBadge2 },
  { id: "otb", label: "OTB", icon: FileCheck2 },
  { id: "attestation", label: "Attestation", icon: FileCheck2 },
  { id: "stamping", label: "Stamping", icon: Stamp },
];

export function HomeServicePanel() {
  const [activeTab, setActiveTab] = useState<TabId>("international");
  const [query, setQuery] = useState("");
  const { openDrawer } = useBookingDrawer();

  const q = query.trim().toLowerCase();

  // Compute live flight counts & starting fares from FLIGHT_INVENTORY (never hardcoded)
  const intlCards = useMemo(() => {
    return INTERNATIONAL_AIRPORTS.filter(
      (a) =>
        !q ||
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
    ).map((a) => ({
      ...a,
      meta: AIRPORT_MAP[a.code],
      stats: getDestinationStats(a.code, "international"),
    }));
  }, [q]);

  const domesticCards = useMemo(() => {
    return DOMESTIC_AIRPORTS.filter(
      (a) =>
        !q ||
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q)
    ).map((a) => ({
      ...a,
      meta: AIRPORT_MAP[a.code],
      stats: getDestinationStats(a.code, "domestic"),
    }));
  }, [q]);

  const departuresAll = useMemo(
    () => FLIGHT_INVENTORY.filter((f) => f.category === "international"),
    []
  );

  const filteredDepartures = useMemo(
    () =>
      departuresAll
        .filter(
          (f) =>
            !q ||
            f.originCode.toLowerCase().includes(q) ||
            f.destinationCode.toLowerCase().includes(q) ||
            f.originCity.toLowerCase().includes(q) ||
            f.destinationCity.toLowerCase().includes(q) ||
            f.airline.toLowerCase().includes(q) ||
            f.flightNumber.toLowerCase().includes(q)
        )
        .slice(0, 18),
    [departuresAll, q]
  );

  const filteredVisas = useMemo(
    () => VISA_COUNTRIES.filter((v) => !q || v.country.toLowerCase().includes(q)),
    [q]
  );

  const totalCountText = (() => {
    switch (activeTab) {
      case "international":
        return `${intlCards.length} of ${INTERNATIONAL_AIRPORTS.length} destinations`;
      case "domestic":
        return `${domesticCards.length} of ${DOMESTIC_AIRPORTS.length} hubs`;
      case "departures":
        return `${filteredDepartures.length} shown · ${departuresAll.length} total flights`;
      case "visa":
        return `${filteredVisas.length} of ${VISA_COUNTRIES.length} countries`;
      case "otb":
        return `${OTB_COUNTRIES.length} countries`;
      case "attestation":
        return `${ATTESTATION_CATEGORIES.length} categories`;
      case "stamping":
        return `${STAMPING_CATEGORIES.length} options`;
      case "umrah":
        return `4 pilgrimage services`;
    }
  })();

  const showFilterBar =
    activeTab === "international" ||
    activeTab === "domestic" ||
    activeTab === "departures" ||
    activeTab === "visa";

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 -mt-10 relative z-10">
      <div className="bg-white rounded-2xl shadow-[0_12px_32px_-12px_rgba(7,26,48,0.18)] border border-slate-200 p-3.5 sm:p-5">
        {/* Horizontal-Scrollable 8-Tab Selector */}
        <div
          className="flex items-center gap-1.5 pb-3.5 border-b border-slate-100 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Flytech Travel Services"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setQuery("");
                }}
                className={`relative font-heading inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#0B66A8] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-[#081B33]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Instant Filter Bar */}
        {showFilterBar && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3.5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === "departures"
                    ? "Filter by origin, destination, airline, or flight no..."
                    : activeTab === "visa"
                    ? "Filter visa countries..."
                    : "Filter by city, airport code, or country..."
                }
                className="w-full rounded-full border border-slate-300 bg-slate-50/60 focus:bg-white pl-9 pr-8 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="text-xs text-slate-500 font-medium tabular-nums">
              {totalCountText}
            </div>
          </div>
        )}

        {/* Tab Bodies with smooth fade transition */}
        <div key={activeTab} className="pt-1.5 animate-fade-in">
          {activeTab === "international" &&
            (intlCards.length === 0 ? (
              <div className="py-10 text-center space-y-2 border border-dashed border-slate-300 rounded-xl bg-slate-50/50">
                <p className="text-sm font-medium text-slate-700">
                  No destinations match &ldquo;{query}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-semibold text-[#0B66A8] hover:underline"
                >
                  Reset search filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {intlCards.map((a) => {
                  const hasFlights = a.stats.totalFlights > 0;
                  return (
                    <Link
                      key={a.code}
                      href={`/flights/international/${a.code}`}
                      className="card-lift group border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between hover:border-[#0284C7]"
                    >
                      {/* Compact visual header strip */}
                      <div
                        className={`h-14 bg-gradient-to-r ${
                          a.meta?.accent ?? "from-[#081B33] to-[#0B66A8]"
                        } px-3.5 flex items-center justify-between text-white`}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-wider text-sky-100/90 font-medium truncate">
                            {a.country}
                          </div>
                          <div className="font-heading font-bold text-sm leading-tight truncate">
                            {a.city}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-white/15 border border-white/25 font-heading font-extrabold text-sm tracking-wide shrink-0">
                          {a.code}
                        </span>
                      </div>

                      {/* Dynamic availability & starting fare */}
                      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          {hasFlights ? (
                            <>
                              <div className="text-xs font-bold text-[#0F172A] tabular-nums">
                                From {formatINR(a.stats.startingFare!)}
                              </div>
                              <div className="text-[11px] text-emerald-700 font-medium tabular-nums">
                                {a.stats.totalFlights} {a.stats.totalFlights === 1 ? "flight" : "flights"} · {a.stats.originCount} {a.stats.originCount === 1 ? "hub" : "hubs"}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="text-xs font-semibold text-slate-500">
                                On Request
                              </div>
                              <div className="text-[11px] text-slate-400">
                                0 series fares
                              </div>
                            </>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B66A8] group-hover:bg-[#0284C7] text-white text-[11px] font-semibold shrink-0 transition-colors">
                          View
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}

          {activeTab === "domestic" &&
            (domesticCards.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-xl">
                No domestic hubs match &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {domesticCards.map((a) => (
                  <Link
                    key={a.code}
                    href={`/flights/domestic/${a.code}`}
                    className="card-lift group border border-slate-200 rounded-xl overflow-hidden bg-white hover:border-[#0284C7] flex flex-col justify-between"
                  >
                    <div
                      className={`h-14 bg-gradient-to-r ${
                        a.meta?.accent ?? "from-[#0B2C52] to-[#0284C7]"
                      } px-3 flex items-center justify-between text-white`}
                    >
                      <div className="font-heading font-bold text-sm truncate">{a.city}</div>
                      <span className="px-2 py-0.5 rounded bg-white/15 border border-white/25 font-heading font-extrabold text-sm">
                        {a.code}
                      </span>
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] tabular-nums">
                          {a.stats.startingFare ? `From ${formatINR(a.stats.startingFare)}` : "On Request"}
                        </div>
                        <div className="text-[11px] text-emerald-700 font-medium">
                          {a.stats.totalFlights} available
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-[#0B66A8] text-white text-[11px] font-semibold">
                        GO
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ))}

          {activeTab === "departures" && (
            <div className="space-y-3">
              {filteredDepartures.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-xl">
                  No departures match &ldquo;{query}&rdquo;. Try SHJ, DXB, CCJ, or Air Arabia.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredDepartures.map((f) => {
                    const d = formatDateShort(f.travelDate);
                    const soldOut = f.seatsAvailable === 0;
                    return (
                      <div
                        key={f.id}
                        className={`border rounded-xl p-3.5 bg-white grid grid-cols-[1fr_1px_auto] gap-3 items-center transition-colors ${
                          soldOut
                            ? "border-slate-200 opacity-75"
                            : "border-slate-200 hover:border-[#0284C7]"
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <AirlineLogo code={f.airlineCode} name={f.airline} size="sm" />
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#081B33] truncate">
                                {f.airline}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {f.flightNumber} · {d.month} {d.day}
                              </div>
                            </div>
                          </div>
                          <div className="text-sm font-bold text-[#0F172A]">
                            {f.originCode} → {f.destinationCode}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {f.depTime} – {f.arrTime} · {f.duration}
                          </div>
                        </div>
                        <div className="w-px h-full bg-slate-200" />
                        <div className="text-right space-y-1 min-w-[92px]">
                          <div className="text-[10px] text-slate-500">
                            {f.checkinBaggage} + {f.cabinBaggage}
                          </div>
                          <div className="text-base font-bold text-[#0F172A] tabular-nums">
                            {formatINR(f.fareINR)}
                          </div>
                          <div
                            className={`text-[10px] font-semibold ${
                              soldOut
                                ? "text-slate-400"
                                : f.seatsAvailable <= 2
                                ? "text-amber-700"
                                : "text-emerald-700"
                            }`}
                          >
                            {soldOut ? "Sold Out" : `${f.seatsAvailable} seats left`}
                          </div>
                          <button
                            type="button"
                            disabled={soldOut}
                            onClick={() =>
                              openDrawer({
                                type: "FLIGHT",
                                title: `${f.originCode} → ${f.destinationCode} (${f.airline} ${f.flightNumber})`,
                                subtitle: `${f.travelDate} · ${f.depTime}–${f.arrTime} · ${f.checkinBaggage}/${f.cabinBaggage}`,
                                priceLabel: formatINR(f.fareINR),
                                referenceId: f.id,
                              })
                            }
                            className={`mt-0.5 px-3 py-1 rounded text-xs font-semibold transition-colors ${
                              soldOut
                                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                                : "bg-[#0B66A8] hover:bg-[#0284C7] text-white cursor-pointer"
                            }`}
                          >
                            {soldOut ? "Waitlist" : "Book Now"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="flex justify-center pt-2">
                <Link
                  href="/departures"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0B66A8] text-[#0B66A8] hover:bg-[#E0F2FE]/50 text-xs font-semibold transition-colors"
                >
                  Open Full Departure Board &amp; Advanced Filters
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {activeTab === "umrah" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-2">
              {[
                { title: "Hajj Flights", desc: "Dedicated seasonal charter & group seats", href: "/umrah/hajj-flights" },
                { title: "Umrah Flights", desc: "Direct & connecting seats from Kerala hubs", href: "/umrah/flights" },
                { title: "Umrah Packages", desc: "10 & 15 day Makkah / Madinah packages", href: "/umrah/packages" },
                { title: "Umrah E-Visa", desc: "Group & individual Umrah visas", href: "/umrah/visa" },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="card-lift border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] hover:bg-sky-50/30 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="font-heading font-semibold text-sm text-[#081B33]">{item.title}</div>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B66A8]">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "visa" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 max-h-72 overflow-y-auto pr-1">
              {filteredVisas.map((v) => (
                <Link
                  key={v.slug}
                  href={`/visa/${v.slug}`}
                  className="card-lift border border-slate-200 rounded-lg p-2.5 text-center hover:border-[#0284C7] hover:bg-sky-50/40 transition-colors"
                >
                  <div className="text-xs font-semibold text-[#0F172A] truncate">{v.country}</div>
                  <div className="text-[11px] text-[#0B66A8] font-bold mt-0.5 tabular-nums">
                    {formatINR(v.costINR)}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "otb" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 py-2">
              {OTB_COUNTRIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/services/otb/${c.slug}`}
                  className="card-lift border border-slate-200 rounded-xl p-4 text-center hover:border-[#0284C7] transition-colors"
                >
                  <div className="font-heading font-semibold text-sm text-[#081B33]">{c.label}</div>
                  <div className="text-xs text-[#0B66A8] mt-1 font-medium">View Rates →</div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "attestation" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 py-2">
              {ATTESTATION_CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/services/attestation/${c.slug}`}
                  className="card-lift border border-slate-200 rounded-xl p-3 text-center hover:border-[#0284C7] transition-colors"
                >
                  <div className="font-heading font-semibold text-xs text-[#081B33]">{c.label}</div>
                  <div className="text-[11px] text-[#0B66A8] mt-1 font-medium">Rates →</div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "stamping" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2 max-w-xl">
              {STAMPING_CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/services/stamping/${c.slug}`}
                  className="card-lift border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] transition-colors flex items-center justify-between"
                >
                  <span className="font-heading font-semibold text-sm text-[#081B33]">{c.label}</span>
                  <span className="text-xs text-[#0B66A8] font-medium">View Rates →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
