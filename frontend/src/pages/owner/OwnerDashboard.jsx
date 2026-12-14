import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteEvent, getMyEvents } from "../../api/ownerApi";
import { errorMessage, imageUrl } from "../../api/axios";
import { formatDateTime, typeLabel } from "./eventLabels";
import { EmptyReel } from "../../components/Illustrations";
import "./owner.css";

export default function OwnerDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyEvents()
      .then((data) => setEvents([...data].sort((a, b) => a.dateTime.localeCompare(b.dateTime))))
      .catch((err) => setError(errorMessage(err, "Could not load your events")))
      .finally(() => setLoading(false));
  }, []);

  async function onDelete(event) {
    if (!window.confirm(`Delete "${event.title}"? This cannot be undone.`)) return;
    setError("");
    try {
      await deleteEvent(event.id);
      setEvents((list) => list.filter((e) => e.id !== event.id));
    } catch (err) {
      setError(errorMessage(err, "Could not delete the event"));
    }
  }

  const upcoming = events.filter((e) => new Date(e.dateTime) >= new Date()).length;
  const totalSeats = events.reduce((sum, e) => sum + e.rows * e.seatsPerRow, 0);

  return (
    <div className="cb-page">
      <div className="cb-owner-head">
        <div>
          <h2 className="cb-section-title mb-0">My events</h2>
          <p className="text-muted">Manage your shows and see who is coming.</p>
        </div>
        <Link className="btn btn-primary" to="/owner/events/new">+ Add event</Link>
      </div>

      {error && <div className="alert alert-danger cb-shake">{error}</div>}

      {!loading && events.length > 0 && (
        <div className="row g-3 mb-4 cb-stagger">
          <div className="col-4"><div className="cb-card cb-stat"><div className="cb-stat-label">Events</div><div className="cb-stat-value">{events.length}</div></div></div>
          <div className="col-4"><div className="cb-card cb-stat"><div className="cb-stat-label">Upcoming</div><div className="cb-stat-value">{upcoming}</div></div></div>
          <div className="col-4"><div className="cb-card cb-stat"><div className="cb-stat-label">Total seats</div><div className="cb-stat-value">{totalSeats}</div></div></div>
        </div>
      )}

      {loading ? (
        <div className="cb-card p-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="d-flex gap-3 align-items-center py-2">
              <div className="cb-skeleton" style={{ width: 56, height: 84 }} />
              <div className="flex-grow-1">
                <div className="cb-skeleton cb-skeleton-line" style={{ width: "40%" }} />
                <div className="cb-skeleton cb-skeleton-line" style={{ width: "25%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="cb-card cb-empty">
          <EmptyReel />
          <h5>You haven't posted any events yet.</h5>
          <p>Add your first movie, comedy show or live event.</p>
          <Link className="btn btn-primary" to="/owner/events/new">Post your first event</Link>
        </div>
      ) : (
        <div className="table-responsive card">
          <table className="table align-middle mb-0 cb-owner-table">
            <thead className="table-light">
              <tr>
                <th>Poster</th>
                <th>Title</th>
                <th>When / where</th>
                <th className="text-end">Price</th>
                <th className="text-end">Seats</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id}>
                  <td><img className="poster-thumb" src={imageUrl(e.imagePath)} alt={e.title} /></td>
                  <td>
                    <div className="fw-semibold">{e.title}</div>
                    <span className="badge bg-info me-1">{typeLabel(e.type)}</span>
                    {e.language && <span className="badge bg-light border">{e.language}</span>}
                  </td>
                  <td>
                    <div>{formatDateTime(e.dateTime)}</div>
                    <small className="text-muted">{e.venue}</small>
                  </td>
                  <td className="text-end" data-label="Price">₹{e.price}</td>
                  <td className="text-end" data-label="Seats">{e.rows * e.seatsPerRow}</td>
                  <td className="text-end">
                    <div className="cb-owner-actions">
                      <Link className="btn btn-sm btn-outline-primary" to={`/owner/events/${e.id}/bookings`}>Bookings</Link>
                      <Link className="btn btn-sm btn-outline-secondary" to={`/owner/events/${e.id}/edit`}>Edit</Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(e)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
