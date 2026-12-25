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
} from "lucide-react";
import {
  ATTESTATION_CATEGORIES,
  DOMESTIC_AIRPORTS,
  FLIGHT_LISTINGS,
  INTERNATIONAL_AIRPORTS,
  OTB_COUNTRIES,
  STAMPING_CATEGORIES,
  VISA_COUNTRIES,
} from "@/lib/mock-data";
import { formatDateShort, formatINR } from "@/lib/format";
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

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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

  const filteredIntl = useMemo(
    () =>
      INTERNATIONAL_AIRPORTS.filter(
        (a) =>
          !q ||
          a.code.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          a.country.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredDomestic = useMemo(
    () =>
      DOMESTIC_AIRPORTS.filter(
        (a) =>
          !q ||
          a.code.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredDepartures = useMemo(
    () =>
      FLIGHT_LISTINGS.filter(
        (f) =>
          f.category === "international" &&
          (!q ||
            f.originCode.toLowerCase().includes(q) ||
            f.destinationCode.toLowerCase().includes(q) ||
            f.originCity.toLowerCase().includes(q) ||
            f.destinationCity.toLowerCase().includes(q) ||
            f.airline.toLowerCase().includes(q))
      ),
    [q]
  );

  const filteredVisas = useMemo(
    () => VISA_COUNTRIES.filter((v) => !q || v.country.toLowerCase().includes(q)),
    [q]
  );

  const totalCountText = (() => {
    switch (activeTab) {
      case "international":
        return `${filteredIntl.length} of ${INTERNATIONAL_AIRPORTS.length} options`;
      case "domestic":
        return `${filteredDomestic.length} of ${DOMESTIC_AIRPORTS.length} options`;
      case "departures":
        return `${filteredDepartures.length} of ${FLIGHT_LISTINGS.filter((f) => f.category === "international").length} options`;
      case "visa":
        return `${filteredVisas.length} of ${VISA_COUNTRIES.length} options`;
      case "otb":
        return `${OTB_COUNTRIES.length} countries`;
      case "attestation":
        return `${ATTESTATION_CATEGORIES.length} categories`;
      case "stamping":
        return `${STAMPING_CATEGORIES.length} options`;
      case "umrah":
        return `4 services`;
    }
  })();

  return (
    <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-4 md:p-5">
        {/* 8-Tab Selector */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setQuery("");
                }}
                className={`font-heading inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                  active
                    ? "bg-[#0B66A8] text-white shadow-sm"
                    : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Bar + Match Count */}
        {(activeTab === "international" ||
          activeTab === "domestic" ||
          activeTab === "departures" ||
          activeTab === "visa") && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by city, airport code, or country..."
                className="w-full rounded-full border border-slate-300 pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>
            <div className="text-xs text-slate-500 font-medium tabular-nums">
              {totalCountText}
            </div>
          </div>
        )}

        {/* Tab Bodies */}
        <div className="pt-2">
          {activeTab === "international" && (
            filteredIntl.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-lg">
                No international airports match &ldquo;{query}&rdquo;. Clear the filter to view all 24 destinations.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredIntl.map((airport) => (
                  <div
                    key={airport.code}
                    className="border border-slate-200 rounded-xl p-3.5 hover:border-[#0284C7] transition-colors bg-white flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                          {airport.city}
                        </div>
                        <div className="mt-1 inline-block px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0B66A8] font-heading font-bold text-lg">
                          {airport.code}
                        </div>
                      </div>
                      <PlaneTakeoff className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500 truncate">{airport.country}</span>
                      <Link
                        href={`/flights/international/${airport.code}`}
                        className="px-3 py-1 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold shrink-0"
                      >
                        GO
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {activeTab === "domestic" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {filteredDomestic.map((airport) => (
                <div
                  key={airport.code}
                  className="border border-slate-200 rounded-xl p-3.5 hover:border-[#0284C7] transition-colors bg-white flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                      {airport.city}
                    </div>
                    <div className="mt-1 inline-block px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0B66A8] font-heading font-bold text-lg">
                      {airport.code}
                    </div>
                  </div>
                  <Link
                    href={`/flights/domestic/${airport.code}`}
                    className="w-full text-center px-3 py-1.5 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
                  >
                    GO
                  </Link>
                </div>
              ))}
            </div>
          )}

          {activeTab === "departures" && (
            filteredDepartures.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-lg">
                No departures match &ldquo;{query}&rdquo;. Try searching COK, CCJ, DXB, or DMM.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredDepartures.map((f) => {
                  const d = formatDateShort(f.travelDate);
                  return (
                    <div
                      key={f.id}
                      className="border border-slate-200 rounded-xl p-3.5 bg-white grid grid-cols-[1fr_1px_1fr] gap-3 items-center"
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#081B33]">{f.airline}</div>
                        <div className="text-[11px] text-slate-500 uppercase">
                          {d.month} {d.day}
                        </div>
                        <div className="text-sm font-bold text-[#0F172A]">
                          {f.originCode} – {f.destinationCode}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          DEP({f.depTime}) · ARR({f.arrTime})
                        </div>
                      </div>
                      <div className="w-px h-full bg-slate-200" />
                      <div className="text-right space-y-1">
                        <div className="text-[10px] text-slate-500">
                          {f.checkinBaggage} - {f.cabinBaggage}
                        </div>
                        <div className="text-base font-bold text-[#0F172A] tabular-nums">
                          {f.fareINR ? formatINR(f.fareINR) : "SPECIAL"}
                        </div>
                        <div className="text-[11px] text-emerald-700 font-medium">
                          {f.seatsAvailable} available
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openDrawer({
                              type: "FLIGHT",
                              title: `${f.originCode} → ${f.destinationCode} (${f.airline})`,
                              subtitle: `${f.travelDate} · ${f.depTime}–${f.arrTime}`,
                              priceLabel: f.fareINR ? formatINR(f.fareINR) : "SPECIAL",
                              referenceId: f.id,
                            })
                          }
                          className="mt-1 px-3 py-1 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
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
                  className="border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] hover:bg-sky-50/30 transition-colors flex flex-col justify-between gap-2"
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
                  className="border border-slate-200 rounded-lg p-2.5 text-center hover:border-[#0284C7] hover:bg-sky-50/40 transition-colors"
                >
                  <div className="text-xs font-semibold text-[#0F172A] truncate">{v.country}</div>
                  <div className="text-[11px] text-[#0B66A8] font-medium mt-0.5 tabular-nums">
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
                  className="border border-slate-200 rounded-xl p-4 text-center hover:border-[#0284C7] transition-colors"
                >
                  <div className="font-heading font-semibold text-sm text-[#081B33]">{c.label}</div>
                  <div className="text-xs text-[#0B66A8] mt-1 font-medium">Details →</div>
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
                  className="border border-slate-200 rounded-xl p-3 text-center hover:border-[#0284C7] transition-colors"
                >
                  <div className="font-heading font-semibold text-xs text-[#081B33]">{c.label}</div>
                  <div className="text-[11px] text-[#0B66A8] mt-1 font-medium">Details →</div>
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
                  className="border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] transition-colors flex items-center justify-between"
                >
                  <span className="font-heading font-semibold text-sm text-[#081B33]">{c.label}</span>
                  <span className="text-xs text-[#0B66A8] font-medium">Details →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
