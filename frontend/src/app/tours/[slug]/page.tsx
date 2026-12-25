"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Star, CheckCircle2, XCircle, ChevronDown, ChevronUp } from "lucide-react";
import { TOUR_DESTINATIONS } from "@/lib/mock-data";
import { formatDateDMY, formatINR } from "@/lib/format";
import { useBookingDrawer } from "@/components/BookingDrawer";

export default function TourDetailPage() {
  const params = useParams<{ slug: string }>();
  const { openDrawer } = useBookingDrawer();
  const dest = TOUR_DESTINATIONS.find((t) => t.slug === params.slug);

  const [openDay, setOpenDay] = useState<number>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviews, setReviews] = useState([
    { id: "r1", name: "Verified Agent", comment: "Smooth ground transfers and well-paced itinerary for our family group." },
  ]);

  if (!dest) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="font-heading text-xl font-bold text-[#081B33]">Tour Destination Not Found</h1>
        <Link href="/tours" className="inline-block mt-4 text-sm text-[#0B66A8] underline">
          Back to Tours
        </Link>
      </div>
    );
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !comment.trim()) {
      setReviewError("All review fields (Name, Email, Comments) are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setReviewError("Please provide a valid email address.");
      return;
    }
    setReviewError("");
    setReviews((prev) => [{ id: `r-${Date.now()}`, name: name.trim(), comment: comment.trim() }, ...prev]);
    setName("");
    setEmail("");
    setComment("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <Link href="/tours" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B66A8] hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Tours
      </Link>

      {/* Summary Banner */}
      <div className="bg-gradient-to-r from-[#081B33] to-[#0B66A8] text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-300" />
            <span>Excellent · {dest.rating}/5 ({dest.reviewCount} reviews)</span>
          </div>
          <h1 className="font-heading text-3xl font-bold mt-1">{dest.name}</h1>
          <p className="text-sm text-sky-100 mt-1">{dest.location}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs bg-white/10 rounded-xl p-3.5">
          <div>
            <div className="text-sky-200">Duration</div>
            <div className="font-semibold mt-0.5">{dest.duration}</div>
          </div>
          <div>
            <div className="text-sky-200">Tour Type</div>
            <div className="font-semibold mt-0.5">{dest.tourType}</div>
          </div>
          <div>
            <div className="text-sky-200">Group Size</div>
            <div className="font-semibold mt-0.5">{dest.groupSize}</div>
          </div>
        </div>
      </div>

      {/* Offer Cards: Standard / Deluxe / Super Deluxe */}
      <section>
        <h2 className="font-heading text-lg font-bold text-[#081B33] mb-3">Package Offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dest.offers.map((offer) => (
            <div key={offer.tier} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B66A8] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                  {offer.tier} Package
                </span>
                <div className="text-2xl font-bold text-[#081B33] mt-3 tabular-nums">
                  {formatINR(offer.priceINR)}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Valid: {formatDateDMY(offer.validFrom)} – {formatDateDMY(offer.validTill)}
                </p>
                <p className="text-xs text-slate-700 mt-2.5">{offer.details}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openDrawer({
                    type: "TOUR",
                    title: `${dest.name} — ${offer.tier} Package`,
                    subtitle: `${dest.duration} · ${offer.details}`,
                    priceLabel: formatINR(offer.priceINR),
                  })
                }
                className="w-full py-2 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
              >
                Select Offer
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Overview, Itinerary & Inclusions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="font-heading text-base font-bold text-[#081B33] mb-2">Overview</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{dest.overview}</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="font-heading text-base font-bold text-[#081B33] mb-3">Day-by-Day Itinerary</h2>
            <div className="space-y-2">
              {dest.itinerary.map((d) => {
                const expanded = openDay === d.day;
                return (
                  <div key={d.day} className="border border-slate-200 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenDay(expanded ? 0 : d.day)}
                      className="w-full px-4 py-2.5 bg-slate-50 flex items-center justify-between text-left"
                    >
                      <span className="text-sm font-semibold text-[#081B33]">
                        Day {d.day}: {d.title}
                      </span>
                      {expanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                    </button>
                    {expanded && (
                      <div className="px-4 py-3 text-xs text-slate-700 bg-white border-t border-slate-200">
                        {d.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-heading text-sm font-bold text-[#081B33] mb-2.5">Included</h3>
            <ul className="space-y-2">
              {dest.included.map((i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-heading text-sm font-bold text-[#081B33] mb-2.5">Excluded</h3>
            <ul className="space-y-2">
              {dest.excluded.map((e) => (
                <li key={e} className="flex items-start gap-2 text-xs text-slate-700">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Validated Review Form */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleReviewSubmit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h2 className="font-heading text-base font-bold text-[#081B33]">Write Your Review</h2>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your comments"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
          />
          {reviewError && <p className="text-xs text-red-600">{reviewError}</p>}
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-xs font-semibold"
          >
            Post Comment
          </button>
        </form>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h2 className="font-heading text-base font-bold text-[#081B33]">All Reviews</h2>
          {reviews.map((r) => (
            <div key={r.id} className="border-b border-slate-100 pb-3 last:border-0">
              <div className="text-xs font-semibold text-[#081B33]">{r.name}</div>
              <p className="text-xs text-slate-600 mt-1">{r.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
