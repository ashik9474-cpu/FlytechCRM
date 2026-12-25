"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Briefcase,
  ChevronDown,
  Headphones,
  Plane,
  Globe,
  Menu,
  X,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/lib/mock-data";

const SERVICES_MENU = [
  { label: "OTB (OK to Board)", href: "/services/otb" },
  { label: "Attestation", href: "/services/attestation" },
  { label: "Visa Stamping", href: "/services/stamping" },
  { label: "Hajj Flights", href: "/umrah/hajj-flights" },
  { label: "Umrah Flights", href: "/umrah/flights" },
];

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hide public header inside the B2B ERP shell
  if (pathname.startsWith("/b2b")) {
    return null;
  }

  const navLinkClass = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap ${
      active
        ? "bg-[#E0F2FE] text-[#0B66A8]"
        : "text-[#0F172A] hover:text-[#0B66A8] hover:bg-slate-100"
    }`;
  };

  return (
    <header className="w-full sticky top-0 z-40 shadow-sm">
      {/* Top Utility Strip */}
      <div className="bg-[#081B33] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={`tel:${COMPANY_CONFIG.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 hover:text-white whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_CONFIG.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_CONFIG.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white truncate"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_CONFIG.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-amber-400/70 text-amber-300 hover:bg-amber-400 hover:text-[#081B33] font-semibold transition-colors whitespace-nowrap"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>B2B Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#081B33] flex items-center justify-center text-amber-400">
              <Plane className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="font-heading font-bold text-lg text-[#081B33] tracking-tight">
                {COMPANY_CONFIG.name}
                <span className="text-[#0284C7]">.</span>
              </div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
                {COMPANY_CONFIG.tagline}
              </div>
            </div>
          </Link>

          {/* Desktop Horizontal Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/departures" className={navLinkClass("/departures")}>
              Departures
            </Link>
            <Link href="/visa" className={navLinkClass("/visa")}>
              Visa
            </Link>
            <Link href="/umrah" className={navLinkClass("/umrah")}>
              Hajj / Umrah / Ziyarat
            </Link>
            <Link href="/tours" className={navLinkClass("/tours")}>
              Tours
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 ${navLinkClass("/services")}`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-1 w-52 z-50">
                  <div className="bg-white border border-slate-200 rounded-lg shadow-lg py-1.5">
                    {SERVICES_MENU.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-2 text-[13px] text-slate-700 hover:bg-[#E0F2FE]/60 hover:text-[#0B66A8] font-medium"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#footer_area" className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-[#0F172A] hover:text-[#0B66A8] hover:bg-slate-100">
              Contact
            </a>
          </nav>

          {/* Right Call 24x7 CTA + Mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${COMPANY_CONFIG.supportLine.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-2 bg-[#0284C7] hover:bg-[#0B66A8] text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Call 24×7 {COMPANY_CONFIG.supportLine}</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded border border-slate-200 text-slate-700"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {[
              { label: "Home", href: "/" },
              { label: "Departures (5-Day Grid)", href: "/departures" },
              { label: "Visa", href: "/visa" },
              { label: "Hajj / Umrah / Ziyarat", href: "/umrah" },
              { label: "Tours", href: "/tours" },
              ...SERVICES_MENU,
              { label: "B2B Agent Portal", href: "/b2b/dashboard" },
            ].map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded text-sm text-slate-700 hover:bg-slate-100"
              >
                <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
