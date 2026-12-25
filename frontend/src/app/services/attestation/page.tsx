import Link from "next/link";
import { FileCheck2, ArrowRight } from "lucide-react";
import { ATTESTATION_CATEGORIES } from "@/lib/mock-data";

export default function AttestationDirectoryPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Certificate Attestation</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        <p className="text-xs text-slate-500 mt-2">
          Single database source of truth matching the Home Attestation tab (7 categories).
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {ATTESTATION_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/services/attestation/${c.slug}`}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0284C7] transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0B66A8] flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-base text-[#081B33]">{c.label}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B66A8]">
              More Details <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
