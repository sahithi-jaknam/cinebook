import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventBookings, getMyEvent } from "../../api/ownerApi";
import { errorMessage, imageUrl } from "../../api/axios";
import { formatDateTime, typeLabel } from "./eventLabels";
import "./owner.css";

const money = (n) => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

// Owner view: who booked which seats for one of my events.
export default function EventBookings() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getMyEvent(id), getEventBookings(id)])
      .then(([ev, list]) => {
        setEvent(ev);
        setBookings(list);
      })
      .catch((err) => setError(errorMessage(err, "Could not load bookings")))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="cb-page">
        <div className="cb-skeleton cb-skeleton-line" style={{ width: "30%", height: "2rem" }} />
        <div className="row g-3 my-3">
          {[0, 1, 2].map((i) => <div className="col-4" key={i}><div className="cb-skeleton" style={{ height: 90 }} /></div>)}
        </div>
        <div className="cb-skeleton" style={{ height: 200 }} />
      </div>
    );
  }
  if (error) {
    return (
      <div className="cb-page">
        <div className="alert alert-danger">{error}</div>
        <Link to="/owner/dashboard" className="cb-back-link">&larr; Back to dashboard</Link>
      </div>
    );
  }

  const totalSeats = event.rows * event.seatsPerRow;
  const ticketsSold = bookings.reduce((sum, b) => sum + b.seats.length, 0);
  const revenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="cb-page">
      <Link to="/owner/dashboard" className="cb-back-link mb-3">&larr; Back to dashboard</Link>

      <div className="d-flex gap-3 align-items-center mb-4 mt-3">
        <img className="poster-thumb" src={imageUrl(event.imagePath)} alt={event.title} />
        <div>
          <h2 className="mb-1">{event.title}</h2>
          <div className="text-muted">
            {typeLabel(event.type)} · {formatDateTime(event.dateTime)} · {event.venue}
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4 cb-stagger">
        <div className="col-4">
          <div className="cb-card cb-stat">
            <div className="cb-stat-label">Bookings</div>
            <div className="cb-stat-value">{bookings.length}</div>
          </div>
        </div>
        <div className="col-4">
          <div className="cb-card cb-stat">
            <div className="cb-stat-label">Tickets sold</div>
            <div className="cb-stat-value">{ticketsSold} <small className="fs-6 text-muted">/ {totalSeats}</small></div>
          </div>
        </div>
        <div className="col-4">
          <div className="cb-card cb-stat">
            <div className="cb-stat-label">Revenue</div>
            <div className="cb-stat-value">{money(revenue)}</div>
          </div>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="cb-card cb-empty"><h5>No bookings yet</h5><p className="mb-0">Bookings for this event will appear here.</p></div>
      ) : (
        <div className="table-responsive card">
          <table className="table align-middle mb-0 cb-bookings-table">
            <thead className="table-light">
              <tr>
                <th>Booking #</th>
                <th>User</th>
                <th>Seats</th>
                <th className="text-end">Amount</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.bookingId}>
                  <td>{b.bookingId}</td>
                  <td>{b.userName}</td>
                  <td>
                    {b.seats.map((s) => (
                      <span key={s} className="badge bg-danger me-1">{s}</span>
                    ))}
                  </td>
                  <td className="text-end">{money(b.totalAmount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="table-light fw-bold">
              <tr>
                <td colSpan={2}>Total</td>
                <td>{ticketsSold} ticket{ticketsSold === 1 ? "" : "s"}</td>
                <td className="text-end">{money(revenue)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
