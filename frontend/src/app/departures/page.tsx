"use client";

import React, { useMemo, useState } from "react";
import { Search, Luggage, Calendar } from "lucide-react";
import { FLIGHT_LISTINGS } from "@/lib/mock-data";
import { formatDateShort, formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function DeparturesPage() {
  const [query, setQuery] = useState("");
  const { openDrawer } = useBookingDrawer();

  const flights = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FLIGHT_LISTINGS.filter(
      (f) =>
        f.inFiveDayWindow &&
        (!q ||
          f.originCode.toLowerCase().includes(q) ||
          f.destinationCode.toLowerCase().includes(q) ||
          f.originCity.toLowerCase().includes(q) ||
          f.destinationCity.toLowerCase().includes(q) ||
          f.airline.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">
          International Flights in 5 Days
        </h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        <p className="text-xs text-slate-500 mt-2">
          Compact 4-column operational grid — click Book Now to open the Flytech booking request drawer.
        </p>
      </div>

      {/* Filter Bar (Flytech improvement over reference) */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by origin, destination, city, or airline..."
            className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
        </div>
        <div className="text-xs font-medium text-slate-500 tabular-nums">
          Showing {flights.length} upcoming departures
        </div>
      </div>

      {flights.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-sm text-slate-500">
          No upcoming departures match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flights.map((f) => {
            const d = formatDateShort(f.travelDate);
            const fareLabel = f.fareINR ? formatINR(f.fareINR) : "SPECIAL";
            return (
              <div
                key={f.id}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-[#0F172A] tabular-nums">
                    {fareLabel}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-[#081B33]">
                    {f.airline}
                  </span>
                </div>

                <div className="text-center py-2 border-y border-slate-100">
                  <div className="font-heading text-xl font-bold text-[#081B33] tracking-tight">
                    {f.originCode} – {f.destinationCode}
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {d.month} {d.day}, {d.year}
                    </span>
                  </div>
                  <div className="text-emerald-700 font-semibold">
                    {f.seatsAvailable} {f.seatsAvailable === 1 ? "Seat" : "Seats"} Available
                  </div>
                  <div className="text-slate-500">
                    DEP({f.depTime}) – ARR({f.arrTime})
                  </div>
                  <div className="flex items-center gap-1 text-slate-500">
                    <Luggage className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {f.checkinBaggage} - {f.cabinBaggage}
                      {f.mealIncluded ? " + Meal" : ""}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      type: "FLIGHT",
                      title: `${f.originCode} – ${f.destinationCode} (${f.airline})`,
                      subtitle: `${f.travelDate} · DEP ${f.depTime} – ARR ${f.arrTime}`,
                      priceLabel: fareLabel,
                      referenceId: f.id,
                    })
                  }
                  className="w-full py-2 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold transition-colors"
                >
                  Book Now
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
