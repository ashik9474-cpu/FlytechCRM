import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FLIGHT_LISTINGS } from "@/lib/mock-data";
import { FlightRow } from "@/components/FlightRow";

export default function HajjFlightsPage() {
  const rows = FLIGHT_LISTINGS.filter((f) => f.category === "hajj");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link href="/umrah" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Hajj / Umrah / Ziyarat
      </Link>
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Hajj Flights</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      {rows.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <h2 className="font-heading font-semibold text-base text-[#081B33]">
            Seasonal Hajj flight inventory is currently closed
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Next season&apos;s charter allocations will appear here once published. Contact Flytech&apos;s pilgrimage desk for group seat blocks.
          </p>
          <Link href="/umrah/flights" className="inline-block px-4 py-2 rounded bg-[#0B66A8] text-white text-xs font-semibold">
            View Umrah Flights Instead
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((f) => (
            <FlightRow key={f.id} flight={f} datePosition="middle" />
          ))}
        </div>
      )}
    </div>
  );
}
