import Link from "next/link";
import { Plane, Globe, FileCheck2, ArrowRight, Flame, MapPin } from "lucide-react";
import { HomeServicePanel } from "@/components/HomeServicePanel";
import { TOUR_DESTINATIONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#081B33] via-[#0B2C52] to-[#0F3A63] text-white pt-14 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-amber-300">
            <Plane className="w-3.5 h-3.5" />
            <span>Exclusive B2B Aviation &amp; Travel Portal</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
            Fly With Flytech
          </h1>
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto">
            Get exclusive B2B fares, instant seat availability, Hajj &amp; Umrah packages,
            and global document services in one unified portal.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              { icon: Globe, text: "International & Domestic Fares" },
              { icon: Plane, text: "Hajj & Umrah Seats" },
              { icon: FileCheck2, text: "Global Visas, OTB & Attestation" },
            ].map((b) => (
              <span
                key={b.text}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-100"
              >
                <b.icon className="w-3.5 h-3.5 text-sky-300" />
                {b.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Overlapping 8-Tab Service Panel */}
      <HomeServicePanel />

      {/* Hot Deals Section */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h2 className="font-heading text-xl font-bold text-[#081B33]">Hot Deals</h2>
          </div>
          <Link href="/departures" className="text-xs font-semibold text-[#0B66A8] hover:underline">
            View all departures →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "CCJ – DMM Special",
              subtitle: "Calicut to Dammam · Direct & 1-Stop",
              tag: "From ₹24,500",
              href: "/flights/route/CCJ-DMM",
            },
            {
              title: "COK – DXB Deals",
              subtitle: "Cochin to Dubai · Multiple Dates",
              tag: "From ₹27,500",
              href: "/flights/international/DXB",
            },
            {
              title: "Umrah Packages",
              subtitle: "10 & 15 Days · Makkah & Madinah",
              tag: "Bookings Open",
              href: "/umrah/packages",
            },
            {
              title: "Umrah Flights",
              subtitle: "Direct Seats from CCJ & COK",
              tag: "From ₹42,500",
              href: "/umrah/flights",
            },
          ].map((deal) => (
            <Link
              key={deal.title}
              href={deal.href}
              className="bg-white border border-slate-200 rounded-xl p-4 hover:border-[#0284C7] hover:shadow-sm transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                  {deal.tag}
                </span>
                <h3 className="font-heading font-bold text-base text-[#081B33] mt-2">
                  {deal.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{deal.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B66A8]">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Destinations Section */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#0284C7]" />
            <h2 className="font-heading text-xl font-bold text-[#081B33]">Top Destinations</h2>
          </div>
          <Link href="/tours" className="text-xs font-semibold text-[#0B66A8] hover:underline">
            All tour packages →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TOUR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.slug}
              href={`/tours/${dest.slug}`}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0284C7] transition-all group"
            >
              <div className="h-24 bg-gradient-to-br from-[#0B2C52] to-[#0284C7] p-3 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-wider text-sky-100">{dest.duration}</span>
                <span className="font-heading font-bold text-base leading-tight">{dest.name}</span>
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
