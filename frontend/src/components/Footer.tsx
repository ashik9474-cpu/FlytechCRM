"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Plane, MessageCircle } from "lucide-react";
import { COMPANY_CONFIG } from "@/lib/mock-data";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/b2b")) {
    return null;
  }

  return (
    <footer id="footer_area" className="bg-[#081B33] text-slate-300 border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Quick Links */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded bg-[#0284C7] flex items-center justify-center text-white">
              <Plane className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-white text-base">
              {COMPANY_CONFIG.name} TravelERP
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Enterprise B2B aviation fares, pilgrimage packages, global visas, OTB, attestation,
            and visa stamping platform for authorized travel partners.
          </p>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/departures" className="hover:text-white">International Flights in 5 Days</Link></li>
            <li><Link href="/tours" className="hover:text-white">Tour Packages</Link></li>
            <li><Link href="/login" className="text-amber-300 hover:text-amber-200">B2B Agent Login</Link></li>
          </ul>
        </div>

        {/* Column 2: Travel Services */}
        <div>
          <h4 className="font-heading text-white text-sm font-semibold mb-3">Travel Services</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/visa" className="hover:text-white">Visa Services (53 Countries)</Link></li>
            <li><Link href="/umrah/packages" className="hover:text-white">Umrah &amp; Ziyarat Packages</Link></li>
            <li><Link href="/umrah/visa" className="hover:text-white">Umrah E-Visa</Link></li>
            <li><Link href="/services/otb" className="hover:text-white">OTB (OK to Board)</Link></li>
            <li><Link href="/services/attestation" className="hover:text-white">Certificate Attestation</Link></li>
            <li><Link href="/services/stamping" className="hover:text-white">Visa Stamping</Link></li>
          </ul>
        </div>

        {/* Column 3: 24/7 Support */}
        <div>
          <h4 className="font-heading text-white text-sm font-semibold mb-3">24/7 Support</h4>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{COMPANY_CONFIG.phone} / {COMPANY_CONFIG.supportLine}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{COMPANY_CONFIG.email}</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp Support Desk
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{COMPANY_CONFIG.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800/80 py-3 px-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} {COMPANY_CONFIG.name}. Simulated development environment — fictional seed fares shown.
      </div>
    </footer>
  );
}
