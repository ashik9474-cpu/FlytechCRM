"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { DOCUMENT_SERVICE_RATES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function AttestationPackagesPage() {
  const params = useParams<{ category: string }>();
  const { openDrawer } = useBookingDrawer();
  const rows = DOCUMENT_SERVICE_RATES.filter(
    (r) => r.service === "attestation" && r.categorySlug === params.category
  );
  const title = rows[0]?.categoryLabel ?? params.category.toUpperCase();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/services/attestation" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Attestation Directory
      </Link>
      <div className="text-center mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">{title} – Attestation</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#081B33] text-white text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Processing Time</th>
              <th className="px-4 py-3 text-right">Cost</th>
              <th className="px-4 py-3">Contact Person</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-[#081B33]">{r.country}</td>
                <td className="px-4 py-3 text-slate-700">{r.description}</td>
                <td className="px-4 py-3 text-slate-600 text-xs">{r.processingTime}</td>
                <td className="px-4 py-3 text-right font-bold text-[#0F172A] tabular-nums">
                  {formatINR(r.costINR)}
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs">{r.contactPerson}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      openDrawer({
                        type: "ATTESTATION",
                        title: `${r.categoryLabel} Attestation`,
                        subtitle: `${r.description} · ${r.processingTime}`,
                        priceLabel: formatINR(r.costINR),
                        referenceId: r.id,
                      })
                    }
                    className="px-3 py-1 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
                  >
                    Click to Connect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
