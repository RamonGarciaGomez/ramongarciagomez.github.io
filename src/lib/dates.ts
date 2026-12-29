export function getPostYear(date: Date): number {
  return date.getUTCFullYear();
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatFullDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getPostHref(id: string, date: Date): string {
  return `/${getPostYear(date)}/${id}`;
}
