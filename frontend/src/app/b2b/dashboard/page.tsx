import Link from "next/link";
import { formatINR } from "@/lib/format";

const SUMMARY = [
  { label: "Available Wallet Balance", value: formatINR(485000), tone: "text-emerald-700" },
  { label: "Approved Credit Limit", value: formatINR(250000), tone: "text-[#0B66A8]" },
  { label: "Pending Transactions", value: "7", tone: "text-amber-700" },
  { label: "Outstanding Payments", value: formatINR(62400), tone: "text-rose-700" },
];

const RECENT_BOOKINGS = [
  { ref: "FT-2026-1042", type: "Flight", route: "CCJ → DMM (flynas)", date: "28/12/2026", amount: 36000, status: "CONFIRMED" },
  { ref: "FT-2026-1041", type: "Flight", route: "COK → DXB (Air India Exp)", date: "27/12/2026", amount: 27500, status: "PENDING" },
  { ref: "FT-2026-1040", type: "Visa", route: "Malaysia 30D E-Visa", date: "26/12/2026", amount: 4200, status: "PROCESSING" },
  { ref: "FT-2026-1039", type: "OTB", route: "UAE — IndiGo", date: "26/12/2026", amount: 1000, status: "COMPLETED" },
];

export default function B2BDashboardPage() {
  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="font-heading text-xl font-bold text-[#081B33]">B2B Operations Dashboard</h1>
          <p className="text-xs text-slate-500">
            Compact operational overview (fictional seed metrics for Phase 2 layout review).
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/departures" className="px-3.5 py-1.5 rounded bg-[#0B66A8] text-white text-xs font-semibold hover:bg-[#09548b]">
            + Quick Flight Search
          </Link>
          <Link href="/visa" className="px-3.5 py-1.5 rounded border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50">
            Visa Rates
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY.map((item) => (
          <div key={item.label} className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              {item.label}
            </div>
            <div className={`text-xl font-bold mt-1 tabular-nums ${item.tone}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold text-[#081B33]">Recent Bookings &amp; Requests</h2>
          <span className="text-[11px] text-slate-500">Simulated Sample Data</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5">Ref ID</th>
                <th className="px-4 py-2.5">Service</th>
                <th className="px-4 py-2.5">Details</th>
                <th className="px-4 py-2.5">Date</th>
                <th className="px-4 py-2.5 text-right">Amount</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {RECENT_BOOKINGS.map((b) => (
                <tr key={b.ref} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-semibold text-[#0B66A8]">{b.ref}</td>
                  <td className="px-4 py-2.5 text-slate-600">{b.type}</td>
                  <td className="px-4 py-2.5 text-[#0F172A] font-medium">{b.route}</td>
                  <td className="px-4 py-2.5 text-slate-500 tabular-nums">{b.date}</td>
                  <td className="px-4 py-2.5 text-right font-bold tabular-nums">{formatINR(b.amount)}</td>
                  <td className="px-4 py-2.5">
                    <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 text-[#0B66A8] font-semibold text-[10px]">
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
