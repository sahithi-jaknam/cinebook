export const EVENT_TYPES = [
  { value: "MOVIE", label: "Movie" },
  { value: "COMEDY_SHOW", label: "Comedy show" },
  { value: "OTHER", label: "Other" },
];

export const typeLabel = (type) => EVENT_TYPES.find((t) => t.value === type)?.label ?? type;

export function formatDateTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
