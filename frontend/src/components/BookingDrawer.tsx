"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { COMPANY_CONFIG } from "@/lib/mock-data";

export interface BookingDrawerItem {
  type: "FLIGHT" | "VISA" | "UMRAH" | "TOUR" | "OTB" | "ATTESTATION" | "STAMPING";
  title: string;
  subtitle?: string;
  priceLabel?: string;
  referenceId?: string;
}

interface DrawerContextValue {
  openDrawer: (item: BookingDrawerItem) => void;
  closeDrawer: () => void;
}

const BookingDrawerContext = createContext<DrawerContextValue | null>(null);

export function useBookingDrawer() {
  const ctx = useContext(BookingDrawerContext);
  if (!ctx) throw new Error("useBookingDrawer must be used inside BookingDrawerProvider");
  return ctx;
}

export function BookingDrawerProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<BookingDrawerItem | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const openDrawer = (next: BookingDrawerItem) => {
    setItem(next);
    setSubmittedRef(null);
    setError("");
  };

  const closeDrawer = () => {
    setItem(null);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Full name and phone / WhatsApp number are required.");
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    const ref = `FT-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(ref);
  };

  const whatsappUrl = item
    ? `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Hi Flytech, I would like to enquire about ${item.type}: ${item.title}${
          item.subtitle ? ` (${item.subtitle})` : ""
        }${item.priceLabel ? ` — ${item.priceLabel}` : ""}`
      )}`
    : "#";

  return (
    <BookingDrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}
      {item && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[1px]">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
            <div className="px-5 py-4 bg-[#081B33] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                  {item.type} Request
                </p>
                <h3 className="font-heading text-base font-semibold leading-tight mt-0.5">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-1.5 rounded hover:bg-white/10 text-slate-200"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
                {item.subtitle && <p className="text-slate-700 font-medium">{item.subtitle}</p>}
                {item.priceLabel && (
                  <p className="text-[#0B66A8] font-bold text-base mt-1 tabular-nums">
                    {item.priceLabel}
                  </p>
                )}
                {item.referenceId && (
                  <p className="text-xs text-slate-500 mt-1">Ref ID: {item.referenceId}</p>
                )}
                <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1 mt-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Development Mode: Simulated request — no live booking or payment.</span>
                </div>
              </div>

              {submittedRef ? (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-heading font-semibold text-emerald-900 text-base">
                    Request Logged ({submittedRef})
                  </h4>
                  <p className="text-xs text-emerald-800">
                    Your simulated enquiry has been captured locally for Phase 2 testing. Once the
                    NestJS backend is connected in Phase 3–4, this will persist directly to PostgreSQL.
                  </p>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="w-full py-2 px-4 rounded bg-[#0B66A8] text-white text-sm font-medium hover:bg-[#09548b]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Agent / Passenger Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98xxxxxxxx"
                        className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Quantity / Pax
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="agent@company.com"
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Remarks / Travel Notes
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional passenger preferences, dates, or document notes..."
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2.5 py-1.5">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded bg-[#0B66A8] text-white text-sm font-semibold hover:bg-[#09548b] transition-colors"
                  >
                    Submit Request (Simulated)
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 px-4 rounded border border-emerald-600 text-emerald-700 text-sm font-medium flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Optional: Connect on WhatsApp
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </BookingDrawerContext.Provider>
  );
}
