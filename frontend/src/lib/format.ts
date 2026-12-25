// Formatting helpers for Flytech TravelERP

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateDMY(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDateShort(isoDate: string): { day: string; month: string; year: string } {
  const [y, m, d] = isoDate.split("-");
  const monthIdx = Number(m) - 1;
  return {
    day: d || "",
    month: MONTHS[monthIdx] || m || "",
    year: y || "",
  };
}
