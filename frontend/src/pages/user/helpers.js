export const BASE_URL = "http://localhost:8080";

// Fake data uses full URLs; real events use "/uploads/abc.jpg"
export function imageSrc(path) {
  if (!path) return "https://placehold.co/400x600?text=No+Poster";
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