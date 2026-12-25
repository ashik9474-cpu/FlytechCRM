"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, FileBadge2 } from "lucide-react";
import { VISA_COUNTRIES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";

export default function VisaDirectoryPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VISA_COUNTRIES.filter((v) => !q || v.country.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Visa Services Directory</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        <p className="text-xs text-slate-500 mt-2">
          53 deduplicated countries (fixed duplicate Taiwan entry from reference).
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by country name..."
            className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
        </div>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {filtered.length} of {VISA_COUNTRIES.length} countries
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filtered.map((v) => (
          <div
            key={v.slug}
            className="bg-white border border-slate-200 rounded-xl p-3.5 hover:border-[#0284C7] transition-colors flex flex-col justify-between gap-2.5"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="font-heading font-semibold text-sm text-[#081B33] leading-tight">
                {v.country}
              </div>
              <FileBadge2 className="w-4 h-4 text-[#0284C7] shrink-0" />
            </div>
            <div className="text-xs text-slate-500">
              {v.stayDuration} · {formatINR(v.costINR)}
            </div>
            <Link
              href={`/visa/${v.slug}`}
              className="w-full text-center py-1.5 rounded bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
