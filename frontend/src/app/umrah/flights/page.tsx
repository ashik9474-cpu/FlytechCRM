import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FLIGHT_LISTINGS } from "@/lib/mock-data";
import { FlightRow } from "@/components/FlightRow";

export default function UmrahFlightsPage() {
  const rows = FLIGHT_LISTINGS.filter((f) => f.category === "umrah");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link href="/umrah" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Hajj / Umrah / Ziyarat
      </Link>
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">Umrah Flights</h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="space-y-3">
        <div className="bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white font-heading font-semibold text-sm px-4 py-2.5 rounded-lg">
          Upcoming Umrah Group Departures
        </div>
        {rows.map((f) => (
          <FlightRow key={f.id} flight={f} datePosition="middle" />
        ))}
      </div>
    </div>
  );
}
