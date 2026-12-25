"use client";

import React from "react";
import { Luggage, Utensils, Info, Plane } from "lucide-react";
import { FlightInventoryItem } from "@/lib/flight-inventory";
import { formatDateShort, formatINR } from "@/lib/format";
import { AirlineLogo } from "./AirlineLogo";
import { useBookingDrawer } from "./BookingDrawer";

interface FlightRowProps {
  flight: FlightInventoryItem;
  datePosition?: "left" | "middle";
}

export function FlightRow({ flight, datePosition = "left" }: FlightRowProps) {
  const { openDrawer } = useBookingDrawer();
  const dateObj = formatDateShort(flight.travelDate);
  const soldOut = flight.seatsAvailable === 0;
  const lowSeats = flight.seatsAvailable > 0 && flight.seatsAvailable <= 2;

  const fareLabel =
    flight.fareType === "SPECIAL"
      ? `SPECIAL`
      : formatINR(flight.fareINR);

  const dateBadge = (
    <div className="w-14 text-center shrink-0 rounded-lg bg-slate-50 border border-slate-200 py-1.5 px-1">
      <div className="text-[10px] font-bold uppercase text-slate-500 leading-none">
        {dateObj.month}
      </div>
      <div className="text-lg font-extrabold text-[#0B66A8] leading-tight tabular-nums">
        {dateObj.day}
      </div>
      <div className="text-[9px] text-slate-400 leading-none tabular-nums">
        {dateObj.year}
      </div>
    </div>
  );

  return (
    <div
      className={`animate-fade-slide-up bg-white border rounded-xl px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
        soldOut
          ? "border-slate-200 bg-slate-50/50 opacity-80"
          : "border-slate-200 hover:border-[#0284C7] hover:shadow-md"
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-3.5 lg:gap-4">
        {/* Top Row on Mobile: Date + Airline */}
        <div className="flex items-center gap-3 lg:w-52 shrink-0">
          {datePosition === "left" && dateBadge}
          <AirlineLogo code={flight.airlineCode} name={flight.airline} />
          <div className="min-w-0 leading-tight">
            <div className="text-sm font-bold text-[#0F172A] truncate">
              {flight.airline}
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              {flight.flightNumber}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 lg:hidden">
              <span className="inline-flex items-center gap-0.5">
                <Luggage className="w-3 h-3" /> {flight.checkinBaggage}/{flight.cabinBaggage}
              </span>
              {flight.mealIncluded && (
                <span className="text-emerald-700 font-semibold">· Meal</span>
              )}
            </div>
          </div>
        </div>

        {/* Route & Schedule Timeline */}
        <div className="flex-1 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 min-w-0 border-y lg:border-y-0 border-slate-100 py-2.5 lg:py-0">
          <div className="min-w-0">
            <div className="text-lg font-extrabold text-[#081B33] leading-none tabular-nums">
              {flight.depTime}
            </div>
            <div className="text-xs font-bold text-[#0B66A8] mt-1">
              {flight.originCode}
              <span className="text-slate-600 font-medium"> · {flight.originCity}</span>
            </div>
            <div className="hidden sm:block text-[10px] text-slate-400 truncate">
              {flight.originAirportName}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center px-1 sm:px-3 min-w-[78px]">
            <span className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">
              {flight.duration}
            </span>
            <div className="w-full flex items-center gap-1 my-0.5">
              <div className="h-[1.5px] flex-1 bg-slate-300" />
              <Plane className="w-3 h-3 text-[#0284C7] shrink-0" />
              <div className="h-[1.5px] flex-1 bg-slate-300" />
            </div>
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-medium">
              Direct
            </span>
          </div>

          <div className="min-w-0 text-right">
            <div className="text-lg font-extrabold text-[#081B33] leading-none tabular-nums">
              {flight.arrTime}
            </div>
            <div className="text-xs font-bold text-[#0B66A8] mt-1">
              <span className="text-slate-600 font-medium">{flight.destinationCity} · </span>
              {flight.destinationCode}
            </div>
            <div className="hidden sm:block text-[10px] text-slate-400 truncate">
              {flight.destinationAirportName}
            </div>
          </div>
        </div>

        {datePosition === "middle" && (
          <div className="hidden lg:block">{dateBadge}</div>
        )}

        {/* Desktop Baggage & Meal Pill */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-1 w-28 shrink-0 border-l border-slate-100 pl-3 text-[11px] text-slate-600">
          <div className="inline-flex items-center gap-1 font-semibold text-slate-700">
            <Luggage className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>{flight.checkinBaggage}</span>
          </div>
          <div className="text-[10px] text-slate-500">Cabin {flight.cabinBaggage}</div>
          {flight.mealIncluded && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-1.5 py-0.5">
              <Utensils className="w-2.5 h-2.5" /> Meal Incl.
            </span>
          )}
        </div>

        {/* Availability + Agent Selling Fare + CTA */}
        <div className="flex items-center justify-between lg:justify-end gap-3 lg:border-l lg:border-slate-100 lg:pl-4 shrink-0">
          {/* Seat Badge */}
          <div
            className={`rounded-lg border px-2.5 py-1.5 text-center min-w-[78px] ${
              soldOut
                ? "bg-slate-100 border-slate-300 text-slate-500"
                : lowSeats
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            <div className="text-[9px] uppercase tracking-wider font-bold leading-none">
              {soldOut ? "Status" : "Seats"}
            </div>
            <div className="text-sm font-extrabold leading-tight mt-0.5 tabular-nums">
              {soldOut ? "Sold Out" : `${flight.seatsAvailable} left`}
            </div>
          </div>

          {/* Fare + Action */}
          <div className="flex items-center lg:flex-col lg:items-end gap-3 lg:gap-1 min-w-[110px]">
            <div className="text-right">
              <div className="flex items-center justify-end gap-1">
                <span className="text-lg font-extrabold text-[#081B33] leading-none tabular-nums">
                  {fareLabel}
                </span>
                {flight.fareType === "SPECIAL" && (
                  <span
                    title="Special negotiated B2B fare — submit request for final net confirmation"
                    className="text-[#0284C7] cursor-help"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div className="text-[10px] text-slate-400">Agent Fare</div>
            </div>

            <button
              type="button"
              disabled={soldOut}
              onClick={() =>
                openDrawer({
                  type: "FLIGHT",
                  title: `${flight.originCode} → ${flight.destinationCode} (${flight.airline} ${flight.flightNumber})`,
                  subtitle: `${flight.travelDate} · Dep ${flight.depTime} – Arr ${flight.arrTime} · ${flight.checkinBaggage} / ${flight.cabinBaggage}${flight.mealIncluded ? " + Meal" : ""}`,
                  priceLabel:
                    flight.fareType === "SPECIAL"
                      ? `SPECIAL (Est. ${formatINR(flight.fareINR)})`
                      : formatINR(flight.fareINR),
                  referenceId: flight.id,
                })
              }
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                soldOut
                  ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                  : "bg-[#0B66A8] hover:bg-[#0284C7] text-white shadow-sm cursor-pointer"
              }`}
            >
              {soldOut ? "Sold Out" : "Book Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
