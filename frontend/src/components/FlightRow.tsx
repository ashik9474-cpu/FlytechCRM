"use client";

import React from "react";
import { ArrowRight, Luggage, Utensils, Info } from "lucide-react";
import { FlightListing } from "@/lib/mock-data";
import { formatDateShort, formatINR } from "@/lib/format";
import { useBookingDrawer } from "./BookingDrawer";

interface FlightRowProps {
  flight: FlightListing;
  datePosition?: "left" | "middle";
}

export function FlightRow({ flight, datePosition = "middle" }: FlightRowProps) {
  const { openDrawer } = useBookingDrawer();
  const dateObj = formatDateShort(flight.travelDate);

  const fareLabel =
    flight.fareType === "NUMERIC" && flight.fareINR
      ? formatINR(flight.fareINR)
      : flight.fareType === "SPECIAL"
      ? "SPECIAL"
      : "ON REQUEST";

  const dateBadge = (
    <div className="w-14 text-center shrink-0">
      <div className="text-[11px] font-semibold uppercase text-slate-500">{dateObj.month}</div>
      <div className="text-xl font-bold text-[#0B66A8] leading-none tabular-nums">{dateObj.day}</div>
      <div className="text-[10px] text-slate-400 mt-0.5 tabular-nums">{dateObj.year}</div>
    </div>
  );

  return (
    <div className="bg-white border border-slate-200 rounded-lg px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col md:flex-row md:items-center gap-4">
      {datePosition === "left" && dateBadge}

      {/* Airline */}
      <div className="md:w-36 shrink-0 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded border border-slate-200 bg-slate-50 flex items-center justify-center font-heading font-bold text-xs text-[#081B33]">
          {flight.airlineCode}
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-[#0F172A]">{flight.airline}</div>
          <div className="text-[11px] text-slate-500">{flight.flightNumber}</div>
        </div>
      </div>

      {/* From -> To */}
      <div className="flex-1 grid grid-cols-[1fr_auto_1fr] items-center gap-3 min-w-0">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">From</div>
          <div className="text-sm font-bold text-[#0F172A] truncate">{flight.originCity.toUpperCase()}</div>
          <div className="text-[11px] text-slate-600">
            {flight.originCode} · Dep {flight.depTime}
          </div>
        </div>
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[#0284C7]">
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">To</div>
          <div className="text-sm font-bold text-[#0F172A] truncate">{flight.destinationCity.toUpperCase()}</div>
          <div className="text-[11px] text-slate-600">
            {flight.destinationCode} · Arr {flight.arrTime}
          </div>
        </div>
      </div>

      {datePosition === "middle" && (
        <div className="hidden md:block border-l border-slate-200 pl-3">{dateBadge}</div>
      )}

      {/* Available Seats */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-md px-3 py-1.5 text-center shrink-0 min-w-[92px]">
        <div className="text-[9px] uppercase tracking-wider font-semibold text-emerald-700">
          Available Seats
        </div>
        <div className="text-base font-bold text-emerald-700 tabular-nums leading-tight">
          {flight.seatsAvailable}
        </div>
      </div>

      {/* Fare + Book Now + Luggage */}
      <div className="md:w-40 shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between gap-1.5">
        <div className="flex items-center gap-1">
          <span className="text-base font-bold text-[#0F172A] tabular-nums">{fareLabel}</span>
          {flight.fareType === "SPECIAL" && (
            <span
              title="Special negotiated B2B fare — contact desk or log in for net rate"
              className="text-[#0284C7] cursor-help"
            >
              <Info className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() =>
            openDrawer({
              type: "FLIGHT",
              title: `${flight.originCode} → ${flight.destinationCode} (${flight.airline})`,
              subtitle: `${flight.travelDate} · Dep ${flight.depTime} – Arr ${flight.arrTime} · ${flight.checkinBaggage} / ${flight.cabinBaggage}`,
              priceLabel: fareLabel,
              referenceId: flight.id,
            })
          }
          className="px-4 py-1.5 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Book Now
        </button>
        <div className="hidden md:flex items-center gap-2 text-[10px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Luggage className="w-3 h-3" />
            {flight.checkinBaggage} / {flight.cabinBaggage}
          </span>
          {flight.mealIncluded && (
            <span className="inline-flex items-center gap-0.5 text-emerald-700 font-medium">
              <Utensils className="w-3 h-3" /> Meal
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
