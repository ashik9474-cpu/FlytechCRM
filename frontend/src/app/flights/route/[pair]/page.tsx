import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FLIGHT_LISTINGS } from "@/lib/mock-data";
import { FlightRow } from "@/components/FlightRow";

export default async function RouteSearchPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const [rawOrigin = "", rawDest = ""] = pair.toUpperCase().split("-");

  const rows = FLIGHT_LISTINGS.filter(
    (f) => f.originCode === rawOrigin && f.destinationCode === rawDest
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">
          Flights {rawOrigin} – <span className="text-[#0284C7]">{rawDest}</span>
        </h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
      </div>

      <div className="space-y-3">
        <div className="bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white font-heading font-semibold text-sm px-4 py-2.5 rounded-lg">
          {rawOrigin} – {rawDest}
        </div>
        {rows.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
            No scheduled departures found for {rawOrigin}–{rawDest}.
          </div>
        ) : (
          rows.map((flight) => (
            <FlightRow key={flight.id} flight={flight} datePosition="middle" />
          ))
        )}
      </div>
    </div>
  );
}
