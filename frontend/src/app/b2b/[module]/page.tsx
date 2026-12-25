import Link from "next/link";

export default async function B2BModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const title = module.charAt(0).toUpperCase() + module.slice(1);

  return (
    <div className="max-w-4xl bg-white border border-slate-200 rounded-xl p-6 space-y-3">
      <div className="inline-block px-2.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
        Scheduled for Phase 3–5 (Backend &amp; ERP)
      </div>
      <h1 className="font-heading text-xl font-bold text-[#081B33]">{title} Module</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        This B2B back-office module is reserved in the Flytech architecture sitemap. Full database persistence,
        NestJS REST APIs, decimal accounting, and RBAC permission guards will be wired up in Phases 3–5.
      </p>
      <div className="pt-2 flex gap-2">
        <Link href="/b2b/dashboard" className="px-4 py-2 rounded bg-[#0B66A8] text-white text-xs font-semibold">
          Back to Dashboard
        </Link>
        <Link href="/" className="px-4 py-2 rounded border border-slate-300 text-slate-700 text-xs font-semibold">
          View Public Portal
        </Link>
      </div>
    </div>
  );
}
