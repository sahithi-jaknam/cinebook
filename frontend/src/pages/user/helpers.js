export const BASE_URL = "http://localhost:8080";

// Fake data uses full URLs; real events use "/uploads/abc.jpg"
// Gradient placeholder poster (inline SVG, no external image).
export const PLACEHOLDER_POSTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3b0a1e"/><stop offset=".55" stop-color="#e11d48"/><stop offset="1" stop-color="#f59e0b"/>
      </linearGradient></defs>
      <rect width="400" height="600" fill="url(#g)"/>
      <circle cx="200" cy="270" r="70" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="8"/>
      <path d="M180 235 L240 270 L180 305 Z" fill="rgba(255,255,255,.8)"/>
      <text x="200" y="400" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" font-weight="700" fill="rgba(255,255,255,.8)">CineBook</text>
    </svg>`
  );

export function imageSrc(path) {
  if (!path) return PLACEHOLDER_POSTER;
  return path.startsWith("http") ? path : BASE_URL + path;
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export const TYPE_LABEL = { MOVIE: "Movie", COMEDY_SHOW: "Comedy Show", OTHER: "Event" };

export function seatLabelsFor(rows, seatsPerRow) {
  const out = [];
  for (let r = 0; r < rows; r++) {
    const letter = String.fromCharCode(65 + r);
    const row = [];
    for (let n = 1; n <= seatsPerRow; n++) row.push(letter + n);
    out.push(row);
  }
  return out;
}