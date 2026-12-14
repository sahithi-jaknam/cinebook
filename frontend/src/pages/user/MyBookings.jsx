import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cancelBooking, getMyBookings } from "./userApi";
import { formatDateTime, imageSrc } from "./helpers";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = () =>
    getMyBookings()
      .then((list) => setBookings([...list].sort((a, b) => b.id - a.id)))
      .catch(() => setError("Could not load your bookings. Please log in again."))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    if (!window.confirm("Cancel this booking? Your seats will be released.")) return;
    setBusyId(id);
    setError("");
    try {
      await cancelBooking(id);
      await load();
    } catch {
      setError("Could not cancel the booking. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="container py-4" style={{ textAlign: "left" }}>
      <h2 className="mb-3">My Bookings</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p>Loading...</p>}
      {!loading && !error && bookings.length === 0 && (
        <p>
          You have no bookings yet. <Link to="/">Browse events</Link>
        </p>
      )}

      <div className="d-flex flex-column gap-3">
        {bookings.map((b) => (
          <div className="card shadow-sm" key={b.id}>
            <div className="card-body d-flex flex-wrap gap-3 align-items-center">
              <img
                src={imageSrc(b.event.imagePath)}
                alt={b.event.title}
                style={{ width: 70, height: 100, objectFit: "cover", borderRadius: 6 }}
              />
              <div className="flex-grow-1">
                <h5 className="mb-1">{b.event.title}</h5>
                <div className="text-muted small">
                  {b.event.venue} &middot; {formatDateTime(b.event.dateTime)}
                </div>
                <div>Seats: {b.seats.length ? b.seats.join(", ") : "released"}</div>
                <div>
                  Total: <strong>₹{b.totalAmount}</strong>{" "}
                  <span className={"badge " + (b.status === "CONFIRMED" ? "bg-success" : "bg-secondary")}>
                    {b.status}
                  </span>
                </div>
                <small className="text-muted">
                  Booking #{b.id} &middot; {formatDateTime(b.createdAt)}
                </small>
              </div>
              {b.status === "CONFIRMED" && (
                <button
                  className="btn btn-outline-danger"
                  disabled={busyId === b.id}
                  onClick={() => cancel(b.id)}
                >
                  {busyId === b.id ? "Cancelling..." : "Cancel booking"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}