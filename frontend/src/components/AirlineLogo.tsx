import React from "react";

const AIRLINE_STYLES: Record<string, { bg: string; text: string; ring: string }> = {
  IX: { bg: "bg-orange-50", text: "text-orange-700", ring: "border-orange-200" },
  G9: { bg: "bg-rose-50", text: "text-rose-700", ring: "border-rose-200" },
  SV: { bg: "bg-emerald-50", text: "text-emerald-800", ring: "border-emerald-200" },
  XY: { bg: "bg-cyan-50", text: "text-cyan-800", ring: "border-cyan-200" },
  OV: { bg: "bg-teal-50", text: "text-teal-700", ring: "border-teal-200" },
  GF: { bg: "bg-amber-50", text: "text-amber-800", ring: "border-amber-200" },
  WY: { bg: "bg-sky-50", text: "text-sky-800", ring: "border-sky-200" },
  "6E": { bg: "bg-indigo-50", text: "text-indigo-700", ring: "border-indigo-200" },
  FZ: { bg: "bg-sky-50", text: "text-sky-700", ring: "border-sky-200" },
  EK: { bg: "bg-red-50", text: "text-red-700", ring: "border-red-200" },
  QR: { bg: "bg-fuchsia-50", text: "text-fuchsia-900", ring: "border-fuchsia-200" },
  J9: { bg: "bg-blue-50", text: "text-blue-700", ring: "border-blue-200" },
  AK: { bg: "bg-red-50", text: "text-red-600", ring: "border-red-200" },
  EY: { bg: "bg-amber-50", text: "text-amber-900", ring: "border-amber-200" },
};

export function AirlineLogo({
  code,
  name,
  size = "md",
}: {
  code: string;
  name: string;
  size?: "sm" | "md";
}) {
  const style = AIRLINE_STYLES[code] ?? {
    bg: "bg-slate-50",
    text: "text-slate-700",
    ring: "border-slate-200",
  };
  const dim = size === "sm" ? "w-7 h-7 text-[10px]" : "w-10 h-10 text-xs";

  return (
    <div
      className={`${dim} rounded-lg border ${style.bg} ${style.text} ${style.ring} flex items-center justify-center font-heading font-extrabold tracking-tight shrink-0`}
      title={name}
      aria-label={`${name} (${code})`}
    >
      {code}
    </div>
  );
}
