"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Building2 } from "lucide-react";
import { UMRAH_PACKAGES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function UmrahPackagesPage() {
  const { openDrawer } = useBookingDrawer();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link href="/umrah" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Hajj / Umrah / Ziyarat
      </Link>

      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Umrah &amp; Ziyarat Packages</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UMRAH_PACKAGES.map((pkg) => {
          const priceLabel =
            pkg.fareType === "NUMERIC" && pkg.priceINR
              ? `${formatINR(pkg.priceINR)} / Person`
              : "Call for Price";
          return (
            <div key={pkg.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
              <div className="bg-[#081B33] text-white px-5 py-4 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                    {pkg.duration}
                  </span>
                  <h2 className="font-heading text-lg font-bold mt-0.5">{pkg.title}</h2>
                  <p className="text-xs text-slate-300 mt-1">{pkg.departureHubs}</p>
                </div>
                <Building2 className="w-6 h-6 text-sky-300 shrink-0" />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                      <div className="text-slate-500">Makkah</div>
                      <div className="font-semibold text-[#081B33] mt-0.5">{pkg.makkahHotel}</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                      <div className="text-slate-500">Madinah</div>
                      <div className="font-semibold text-[#081B33] mt-0.5">{pkg.madinahHotel}</div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-slate-500">Per Person Fare</div>
                    <div className="text-lg font-bold text-[#0B66A8] tabular-nums">{priceLabel}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openDrawer({
                        type: "UMRAH",
                        title: pkg.title,
                        subtitle: `${pkg.duration} · ${pkg.departureHubs}`,
                        priceLabel,
                        referenceId: pkg.id,
                      })
                    }
                    className="px-4 py-2 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
