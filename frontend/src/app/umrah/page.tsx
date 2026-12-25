import Link from "next/link";
import { Building2, Plane, FileCheck2, ArrowRight } from "lucide-react";

const CARDS = [
  {
    title: "Hajj | Flights",
    desc: "Dedicated seasonal Hajj charter and group departure listings.",
    href: "/umrah/hajj-flights",
    icon: Plane,
  },
  {
    title: "Umrah | Ziyarat",
    desc: "10 & 15 day Makkah and Madinah packages with direct flights & transfers.",
    href: "/umrah/packages",
    icon: Building2,
  },
  {
    title: "Umrah | Flights",
    desc: "Live Umrah seat availability from Cochin, Calicut, and Kannur.",
    href: "/umrah/flights",
    icon: Plane,
  },
  {
    title: "Umrah | E-Visa",
    desc: "Group & Individual Umrah E-Visa rates and document checklist.",
    href: "/umrah/visa",
    icon: FileCheck2,
  },
];

export default function UmrahHubPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-[#081B33]">
          Hajj / Umrah / Ziyarat
        </h1>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
        <p className="text-xs text-slate-500 mt-2">
          Select a pilgrimage service to view fares, packages, or visa requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CARDS.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0284C7] hover:shadow-sm transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0B66A8] flex items-center justify-center mb-3">
                <card.icon className="w-5 h-5" />
              </div>
              <h2 className="font-heading font-bold text-base text-[#081B33]">{card.title}</h2>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{card.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B66A8]">
              More details <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
