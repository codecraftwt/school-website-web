/** Minimal classNames joiner (no external dependency). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Formats an ISO date string as e.g. "15 Feb 2026". */
export function formatDate(
  input?: string | null,
  opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }
): string {
  if (!input) return "";
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", opts).format(d);
}

/** Formats a date + time, e.g. "15 Feb 2026, 09:00". */
export function formatDateTime(input?: string | null): string {
  return formatDate(input, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Human readable file size. */
export function formatFileSize(kb?: number): string {
  if (!kb) return "";
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

/**
 * Splits events into upcoming and past based on the current time. Kept in this
 * module (rather than inline in a component) so the time read stays out of the
 * component render body.
 */
export function splitEventsByTime<
  T extends { startDate: string; endDate?: string | null }
>(events: T[]): { upcoming: T[]; past: T[] } {
  const now = Date.now();
  const endMs = (e: T) => new Date(e.endDate || e.startDate).getTime();
  return {
    upcoming: events.filter((e) => endMs(e) >= now),
    past: events.filter((e) => endMs(e) < now),
  };
}
