// All data access for the user side lives here.
// Task 7: replace each function body with an axios call (same function names and return shapes).

const delay = (v) => new Promise((r) => setTimeout(() => r(structuredClone(v)), 150));

const EVENTS = [
  { id: 1, title: "Galaxy Wars: Final Frontier", type: "MOVIE", description: "An epic space adventure on the big screen.", language: "English", imagePath: "https://picsum.photos/seed/galaxy/400/600", venue: "PVR Screen 1, Hyderabad", dateTime: "2026-12-20T19:30:00", price: 250, rows: 6, seatsPerRow: 10 },
  { id: 2, title: "Chennai Express Reloaded", type: "MOVIE", description: "A comedy road trip across India.", language: "Hindi", imagePath: "https://picsum.photos/seed/express/400/600", venue: "INOX Screen 3, Hyderabad", dateTime: "2026-12-21T21:00:00", price: 200, rows: 5, seatsPerRow: 8 },
  { id: 3, title: "Laugh Riot Live", type: "COMEDY_SHOW", description: "Stand-up night with the city's funniest comedians.", language: "English", imagePath: "https://picsum.photos/seed/laugh/400/600", venue: "Ravindra Bharathi", dateTime: "2026-12-22T20:00:00", price: 499, rows: 8, seatsPerRow: 12 },
  { id: 4, title: "Kalyana Vaibhogam", type: "MOVIE", description: "A heartwarming family drama.", language: "Telugu", imagePath: "https://picsum.photos/seed/kalyana/400/600", venue: "Prasads IMAX", dateTime: "2026-12-23T18:00:00", price: 300, rows: 7, seatsPerRow: 10 },
  { id: 5, title: "Open Mic Friday", type: "COMEDY_SHOW", description: "New voices, raw jokes, zero filter.", language: "Hindi", imagePath: "https://picsum.photos/seed/openmic/400/600", venue: "Shilpakala Vedika", dateTime: "2026-12-26T19:00:00", price: 350, rows: 4, seatsPerRow: 8 },
  { id: 6, title: "Classical Music Evening", type: "OTHER", description: "A live concert of Carnatic and Hindustani fusion.", language: "Telugu", imagePath: "https://picsum.photos/seed/music/400/600", venue: "Shilpakala Vedika", dateTime: "2026-12-28T18:30:00", price: 600, rows: 5, seatsPerRow: 10 },
];

// seats already booked by other people
const BOOKED = { 1: ["A1", "A2", "B5", "C3"], 2: ["A1"], 3: ["D4", "D5", "D6"], 4: [], 5: ["B1"], 6: [] };

let BOOKINGS = [];
let nextBookingId = 1;

export async function getEvents({ type = "", q = "", language = "" } = {}) {
  const list = EVENTS.filter(
    (e) =>
      (!type || e.type === type) &&
      (!q || e.title.toLowerCase().includes(q.toLowerCase())) &&
      (!language || e.language === language)
  );
  return delay(list);
}

export async function getEvent(id) {
  const e = EVENTS.find((x) => x.id === Number(id));
  if (!e) throw new Error("Event not found");
  return delay(e);
}

export async function getSeats(eventId) {
  const e = EVENTS.find((x) => x.id === Number(eventId));
  if (!e) throw new Error("Event not found");
  return delay({
    rows: e.rows,
    seatsPerRow: e.seatsPerRow,
    price: e.price,
    bookedSeats: BOOKED[e.id] || [],
  });
}

export async function createBooking(eventId, seats) {
  const e = EVENTS.find((x) => x.id === Number(eventId));
  const taken = BOOKED[e.id] || [];
  if (seats.some((s) => taken.includes(s))) {
    const err = new Error("Some seats are already booked");
    err.status = 409;
    throw err;
  }
  BOOKED[e.id] = [...taken, ...seats];
  const booking = {
    id: nextBookingId++,
    event: e,
    seats,
    totalAmount: seats.length * e.price,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
  };
  BOOKINGS.push(booking);
  return delay(booking);
}

export async function getMyBookings() {
  return delay(BOOKINGS);
}

export async function cancelBooking(id) {
  const b = BOOKINGS.find((x) => x.id === Number(id));
  if (!b) throw new Error("Booking not found");
  b.status = "CANCELLED";
  BOOKED[b.event.id] = (BOOKED[b.event.id] || []).filter((s) => !b.seats.includes(s));
  return delay({ ok: true });
}