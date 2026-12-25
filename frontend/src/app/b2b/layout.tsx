"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Plane,
  TicketCheck,
  Users,
  Wallet,
  ReceiptIndianRupee,
  BarChart3,
  Settings,
  ShieldCheck,
  LogOut,
  Globe,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/lib/mock-data";

const SIDEBAR_ITEMS = [
  { label: "Dashboard", href: "/b2b/dashboard", icon: LayoutDashboard },
  { label: "Flight Booking", href: "/b2b/flights", icon: Plane },
  { label: "Bookings & PNR", href: "/b2b/bookings", icon: TicketCheck },
  { label: "Agents & Sub-Agents", href: "/b2b/agents", icon: Users },
  { label: "Wallet & Top-ups", href: "/b2b/wallet", icon: Wallet },
  { label: "Accounts & Ledgers", href: "/b2b/accounts", icon: ReceiptIndianRupee },
  { label: "Reports & Exports", href: "/b2b/reports", icon: BarChart3 },
  { label: "Audit & RBAC", href: "/b2b/audit", icon: ShieldCheck },
  { label: "Admin Settings", href: "/b2b/settings", icon: Settings },
];

export default function B2BLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-[#F4F7FB]">
      {/* Compact Left Sidebar */}
      <aside className="w-60 shrink-0 bg-[#081B33] text-slate-200 flex flex-col border-r border-slate-800">
        <div className="h-14 px-4 flex items-center gap-2.5 border-b border-slate-800">
          <div className="w-8 h-8 rounded bg-[#0284C7] flex items-center justify-center text-white">
            <Plane className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <div className="font-heading font-bold text-sm text-white">
              {COMPANY_CONFIG.name} ERP
            </div>
            <div className="text-[10px] text-amber-300 uppercase tracking-wider">B2B Back-Office</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[#0B66A8] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10"
          >
            <Globe className="w-4 h-4" />
            <span>Public Website</span>
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-amber-300 hover:bg-white/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
              Simulated Dev Mode
            </span>
            <span>B2B Portal Architecture (Proposed — Phase 3–5 APIs pending)</span>
          </div>
          <div className="text-xs font-medium text-[#081B33]">
            Demo Admin · <span className="text-slate-500">INR (₹)</span>
          </div>
        </header>
        <div className="flex-1 p-6 overflow-x-auto">{children}</div>
      </div>
    </div>
  );
}
