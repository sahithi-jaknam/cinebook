import api from "./axios";

// Builds multipart form data; "image" is only added when a file was chosen.
function toFormData(event, imageFile) {
  const fd = new FormData();
  ["title", "type", "description", "language", "venue", "dateTime", "price", "rows", "seatsPerRow"]
    .forEach((key) => fd.append(key, event[key] ?? ""));
  if (imageFile) fd.append("image", imageFile);
  return fd;
}

export async function getMyEvents() {
  const res = await api.get("/api/owner/events");
  return res.data;
}

export async function getMyEvent(id) {
  const res = await api.get(`/api/owner/events/${id}`);
  return res.data;
}

export async function createEvent(event, imageFile) {
  const res = await api.post("/api/owner/events", toFormData(event, imageFile));
  return res.data;
}

export async function updateEvent(id, event, imageFile) {
  const res = await api.put(`/api/owner/events/${id}`, toFormData(event, imageFile));
  return res.data;
}

export async function deleteEvent(id) {
  await api.delete(`/api/owner/events/${id}`);
}

export async function getEventBookings(id) {
  const res = await api.get(`/api/owner/events/${id}/bookings`);
  return res.data;
}
