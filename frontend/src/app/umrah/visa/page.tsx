"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { UMRAH_VISA_RATES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function UmrahVisaPage() {
  const { openDrawer } = useBookingDrawer();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/umrah" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Hajj / Umrah / Ziyarat
      </Link>

      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Umrah E-Visa</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UMRAH_VISA_RATES.map((item) => (
          <div key={item.type} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                {item.currency} · {item.entryType}
              </span>
              <h2 className="font-heading text-xl font-bold text-[#081B33] mt-3">{item.type}</h2>
              <div className="text-2xl font-bold text-[#0B66A8] mt-1 tabular-nums">
                {formatINR(item.priceINR)}
              </div>
              <p className="text-xs text-slate-500 mt-1">Maximum Stay: {item.maxStay}</p>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Required Documents
                </h3>
                <ul className="space-y-1.5">
                  {item.requiredDocs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "VISA",
                  title: item.type,
                  subtitle: `${item.entryType} · Max stay ${item.maxStay}`,
                  priceLabel: formatINR(item.priceINR),
                })
              }
              className="w-full py-2.5 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-sm font-semibold"
            >
              Apply / Enquire
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
