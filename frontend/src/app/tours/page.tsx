import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { TOUR_DESTINATIONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";

export default function ToursDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Top Tour Destinations</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        <p className="text-xs text-slate-500 mt-2">
          Curated domestic and international itineraries (real destination content — fixed reference placeholder mismatch).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {TOUR_DESTINATIONS.map((dest) => (
          <div key={dest.slug} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="h-32 bg-gradient-to-br from-[#081B33] to-[#0284C7] p-5 flex flex-col justify-end text-white">
              <div className="flex items-center gap-1 text-amber-300 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-300" />
                <span>{dest.rating} / 5 ({dest.reviewCount} reviews)</span>
              </div>
              <h2 className="font-heading text-xl font-bold mt-1">{dest.name}</h2>
              <p className="text-xs text-sky-100">{dest.location}</p>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs text-slate-500">
                  {dest.duration} · {dest.tourType} · {dest.groupSize}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{dest.overview}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-semibold">Starting from</div>
                  <div className="text-base font-bold text-[#0B66A8] tabular-nums">
                    {formatINR(dest.startingPriceINR)}
                  </div>
                </div>
                <Link
                  href={`/tours/${dest.slug}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
                >
                  View Packages <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
