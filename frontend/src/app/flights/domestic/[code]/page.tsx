import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DOMESTIC_AIRPORTS, FLIGHT_LISTINGS } from "@/lib/mock-data";
import { FlightRow } from "@/components/FlightRow";

export default async function DomesticDestinationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const upperCode = code.toUpperCase();
  const airport = DOMESTIC_AIRPORTS.find((a) => a.code === upperCode);

  const matching = FLIGHT_LISTINGS.filter(
    (f) => f.category === "domestic" && f.destinationCode === upperCode
  );

  const groups = matching.reduce<Record<string, typeof matching>>((acc, flight) => {
    const key = `${flight.originCode} - ${flight.destinationCode}`;
    acc[key] = acc[key] || [];
    acc[key].push(flight);
    return acc;
  }, {});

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
          Domestic Flights to – <span className="text-[#0284C7]">{upperCode}</span>
        </h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        {airport && <p className="text-xs text-slate-500 mt-2">{airport.name} ({airport.city})</p>}
      </div>

      {Object.keys(groups).length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
          No sample domestic series fares loaded for {upperCode}. Try{" "}
          <Link href="/flights/domestic/BOM" className="text-[#0B66A8] font-semibold underline">
            BOM
          </Link>{" "}
          or{" "}
          <Link href="/flights/domestic/DEL" className="text-[#0B66A8] font-semibold underline">
            DEL
          </Link>.
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([route, rows]) => (
            <div key={route} className="space-y-3">
              <div className="bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white font-heading font-semibold text-sm px-4 py-2.5 rounded-lg">
                {route}
              </div>
              <div className="space-y-3">
                {rows.map((flight) => (
                  <FlightRow key={flight.id} flight={flight} datePosition="left" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
