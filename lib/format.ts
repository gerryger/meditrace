// Locale-aware formatters. Currency defaults to Indonesian Rupiah (SEA-first market).

export function formatDate(
  iso: string,
  opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" },
  locale = "en-US",
) {
  return new Intl.DateTimeFormat(locale, opts).format(new Date(iso));
}

export function formatTime(iso: string, locale = "en-US") {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string, locale = "en-US") {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatCurrency(amount: number, currency = "IDR", locale = "id-ID") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Relative time anchored to a fixed "today" so dummy data reads consistently.
const NOW = new Date("2026-06-16T12:00:00Z");

export function relativeTime(iso: string) {
  const then = new Date(iso).getTime();
  const diffMs = then - NOW.getTime();
  const diffMin = Math.round(diffMs / 60000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const absMin = Math.abs(diffMin);
  if (absMin < 60) return rtf.format(diffMin, "minute");
  const diffHr = Math.round(diffMin / 60);
  if (Math.abs(diffHr) < 24) return rtf.format(diffHr, "hour");
  const diffDay = Math.round(diffHr / 24);
  if (Math.abs(diffDay) < 30) return rtf.format(diffDay, "day");
  const diffMonth = Math.round(diffDay / 30);
  return rtf.format(diffMonth, "month");
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function age(dobIso: string) {
  const dob = new Date(dobIso);
  let years = NOW.getFullYear() - dob.getFullYear();
  const m = NOW.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && NOW.getDate() < dob.getDate())) years--;
  return years;
}
