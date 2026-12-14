import api from "../../api/axios";

// All data access for the user side. Same function names as the fake version.

export async function getEvents({ type = "", q = "", language = "" } = {}) {
  const res = await api.get("/api/events", {
    params: {
      type: type || undefined,
      q: q || undefined,
      language: language || undefined,
    },
  });
  return res.data;
}

export async function getEvent(id) {
  const res = await api.get("/api/events/" + id);
  return res.data;
}

export async function getSeats(eventId) {
  const res = await api.get("/api/events/" + eventId + "/seats");
  return res.data;
}

export async function createBooking(eventId, seats) {
  const res = await api.post("/api/bookings", { eventId: Number(eventId), seats });
  return res.data;
}

export async function getMyBookings() {
  const res = await api.get("/api/bookings/my");
  return res.data;
}

export async function cancelBooking(id) {
  await api.delete("/api/bookings/" + id);
  return { ok: true };
}