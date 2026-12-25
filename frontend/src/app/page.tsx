import Link from "next/link";
import { ArrowRight, Flame, MapPin } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { HomeServicePanel } from "@/components/HomeServicePanel";
import { TOUR_DESTINATIONS } from "@/lib/mock-data";
import { FLIGHT_INVENTORY, getDestinationStats } from "@/lib/flight-inventory";
import { formatINR } from "@/lib/format";

export default function HomePage() {
  const shjStats = getDestinationStats("SHJ", "international");
  const dxbStats = getDestinationStats("DXB", "international");
  const dmmStats = getDestinationStats("DMM", "international");
  const umrahFlights = FLIGHT_INVENTORY.filter((f) => f.category === "umrah" && f.seatsAvailable > 0);
  const umrahMin = umrahFlights.length > 0 ? Math.min(...umrahFlights.map((f) => f.fareINR)) : null;

  return (
    <div>
      {/* Compact Aviation Hero Carousel */}
      <HeroCarousel />

      {/* Overlapping 8-Tab Service Panel */}
      <HomeServicePanel />

      {/* Hot Deals Section (dynamic starting fares from inventory) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 mt-10">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#081B33]">
              Hot Deals &amp; Featured Sectors
            </h2>
          </div>
          <Link href="/departures" className="text-xs font-semibold text-[#0B66A8] hover:underline">
            All departures →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              title: "Sharjah (SHJ) — All Hubs",
              subtitle: `COK, CCJ, CNN, IXE & TRV · ${shjStats.totalFlights} flights`,
              tag: shjStats.startingFare ? `From ${formatINR(shjStats.startingFare)}` : "On Request",
              href: "/flights/international/SHJ",
            },
            {
              title: "Dubai (DXB) Deals",
              subtitle: `${dxbStats.originCount} departure hubs · ${dxbStats.totalFlights} flights`,
              tag: dxbStats.startingFare ? `From ${formatINR(dxbStats.startingFare)}` : "On Request",
              href: "/flights/international/DXB",
            },
            {
              title: "CCJ – DMM Special",
              subtitle: `Calicut to Dammam · ${dmmStats.totalFlights} flights`,
              tag: dmmStats.startingFare ? `From ${formatINR(dmmStats.startingFare)}` : "On Request",
              href: "/flights/route/CCJ-DMM",
            },
            {
              title: "Umrah Group Flights",
              subtitle: "Direct Seats from CCJ & COK",
              tag: umrahMin ? `From ${formatINR(umrahMin)}` : "Bookings Open",
              href: "/umrah/flights",
            },
          ].map((deal) => (
            <Link
              key={deal.title}
              href={deal.href}
              className="card-lift bg-white border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] flex flex-col justify-between gap-3"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold tabular-nums">
                  {deal.tag}
                </span>
                <h3 className="font-heading font-bold text-sm text-[#081B33] mt-2">
                  {deal.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{deal.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B66A8]">
                View Inventory <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Destinations Section */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 mt-10">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#0284C7]" />
            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#081B33]">
              Top Tour Destinations
            </h2>
          </div>
          <Link href="/tours" className="text-xs font-semibold text-[#0B66A8] hover:underline">
            All packages →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TOUR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.slug}
              href={`/tours/${dest.slug}`}
              className="card-lift bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0284C7] group"
            >
              <div className="h-22 bg-gradient-to-br from-[#0B2C52] to-[#0284C7] p-3 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-wider text-sky-100">
                  {dest.duration}
                </span>
                <span className="font-heading font-bold text-base leading-tight">
                  {dest.name}
                </span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A] tabular-nums">
                  From {formatINR(dest.startingPriceINR)}
                </span>
                <span className="text-[11px] text-[#0B66A8] font-semibold group-hover:translate-x-0.5 transition-transform">
                  View →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
