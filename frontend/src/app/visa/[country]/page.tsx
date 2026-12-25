"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { VISA_COUNTRIES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function VisaDetailPage() {
  const params = useParams<{ country: string }>();
  const { openDrawer } = useBookingDrawer();
  const visa = VISA_COUNTRIES.find((v) => v.slug === params.country);

  if (!visa) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="font-heading text-xl font-bold text-[#081B33]">Visa Country Not Found</h1>
        <Link href="/visa" className="inline-block mt-4 text-sm text-[#0B66A8] underline">
          Back to Visa Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/visa"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Visa Directory
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
              Visa Packages
            </p>
            <h1 className="font-heading text-2xl font-bold mt-0.5">{visa.country}</h1>
            <p className="text-xs text-sky-100 mt-1">{visa.visaType}</p>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-[11px] text-sky-200">Cost of Visa</div>
            <div className="text-2xl font-bold tabular-nums">{formatINR(visa.costINR)}</div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Entry Type", value: visa.entryType },
              { label: "Stay Duration", value: visa.stayDuration },
              { label: "Validity", value: visa.validity },
              { label: "Processing Time", value: visa.processingTime },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] text-slate-500">{item.label}</div>
                <div className="text-sm font-semibold text-[#081B33] mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold text-[#081B33] mb-2.5 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0284C7]" /> Required Documents
            </h2>
            <ul className="space-y-2">
              {visa.requiredDocs.map((doc) => (
                <li key={doc} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Handled by: <strong className="text-slate-700">{visa.contactPerson}</strong></span>
            </div>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  type: "VISA",
                  title: `${visa.country} — ${visa.visaType}`,
                  subtitle: `Stay: ${visa.stayDuration} · Processing: ${visa.processingTime}`,
                  priceLabel: formatINR(visa.costINR),
                  referenceId: `VISA-${visa.slug.toUpperCase()}`,
                })
              }
              className="px-6 py-2.5 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-sm font-semibold"
            >
              Click to Connect / Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
