import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { cancelBooking, getMyBookings } from "./userApi";
import { formatDateTime, imageSrc } from "./helpers";
import { EmptyReel } from "../../components/Illustrations";
import "./user.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [confirmId, setConfirmId] = useState(null); // booking waiting for "Yes, cancel" in the modal

  const load = () =>
    getMyBookings()
      .then((list) => setBookings([...list].sort((a, b) => b.id - a.id)))
      .catch(() => setError("Could not load your bookings. Please log in again."))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    setConfirmId(null);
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

  useEffect(() => {
    if (confirmId === null) return;
    const onKey = (e) => { if (e.key === "Escape") setConfirmId(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [confirmId]);

  const pending = bookings.find((b) => b.id === confirmId);

  return (
    <div className="cb-page">
      <h2 className="cb-section-title mb-4">My Bookings</h2>

      {error && <div className="alert alert-danger cb-shake">{error}</div>}

      {loading && (
        <div className="d-flex flex-column gap-3">
          {[0, 1].map((i) => (
            <div className="cb-ticket-card" key={i}>
              <div className="cb-skeleton" style={{ width: 90, height: 135, flex: "none" }} />
              <div className="flex-grow-1 p-3">
                <div className="cb-skeleton cb-skeleton-line" style={{ width: "50%", height: "1.2rem" }} />
                <div className="cb-skeleton cb-skeleton-line" style={{ width: "35%" }} />
                <div className="cb-skeleton cb-skeleton-line" style={{ width: "25%" }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <div className="cb-card cb-empty cb-fade-in">
          <EmptyReel />
          <h5>No bookings yet</h5>
          <p>Your tickets will show up here.</p>
          <Link to="/" className="btn btn-danger">Browse events</Link>
        </div>
      )}

      <div className="d-flex flex-column gap-3 cb-stagger">
        {bookings.map((b) => {
          const confirmed = b.status === "CONFIRMED";
          return (
            <article className={"cb-ticket-card" + (confirmed ? "" : " cancelled")} key={b.id}>
              <img src={imageSrc(b.event.imagePath)} alt={b.event.title} className="cb-ticket-card-poster" />
              <div className="cb-ticket-card-main">
                <div className="d-flex flex-wrap align-items-start justify-content-between gap-2">
                  <h5 className="mb-1">{b.event.title}</h5>
                  <span className={"badge " + (confirmed ? "bg-success" : "bg-secondary")}>{b.status}</span>
                </div>
                <div className="text-muted small mb-2">
                  {b.event.venue} &middot; {formatDateTime(b.event.dateTime)}
                </div>
                <div className="d-flex flex-wrap gap-1 align-items-center">
                  <span className="text-muted small me-1">Seats:</span>
                  {b.seats.length
                    ? b.seats.map((s) => <span key={s} className="badge bg-danger">{s}</span>)
                    : <span className="small text-muted">released</span>}
                </div>
              </div>
              <div className="cb-ticket-card-stub">
                <div className="text-muted small">Total</div>
                <div className="cb-ticket-card-total">₹{b.totalAmount}</div>
                <small className="text-muted d-block mb-2">
                  Booking #{b.id} &middot; {formatDateTime(b.createdAt)}
                </small>
                {confirmed && (
                  <button
                    className="btn btn-sm btn-outline-danger"
                    disabled={busyId === b.id}
                    onClick={() => setConfirmId(b.id)}
                  >
                    {busyId === b.id ? "Cancelling..." : "Cancel booking"}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {pending && createPortal(
        <>
          <div className="modal-backdrop show cb-backdrop" />
          <div className="modal d-block" role="dialog" aria-modal="true" aria-labelledby="cancelTitle"
               onClick={(e) => { if (e.target === e.currentTarget) setConfirmId(null); }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content cb-fade-up">
                <div className="modal-header">
                  <h5 className="modal-title" id="cancelTitle">Cancel this booking?</h5>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setConfirmId(null)} />
                </div>
                <div className="modal-body">
                  <p className="mb-2">
                    <strong>{pending.event.title}</strong>, seats {pending.seats.join(", ")}.
                  </p>
                  <p className="text-muted mb-0">Your seats will be released for other people to book.</p>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-outline-secondary" onClick={() => setConfirmId(null)}>Keep booking</button>
                  <button className="btn btn-danger" onClick={() => cancel(pending.id)}>Yes, cancel</button>
                </div>
              </div>
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
}
