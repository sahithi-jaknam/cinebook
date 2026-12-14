import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteEvent, getMyEvents } from "../../api/ownerApi";
import { errorMessage, imageUrl } from "../../api/axios";
import { formatDateTime, typeLabel } from "./eventLabels";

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

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">My events</h2>
        <Link className="btn btn-primary" to="/owner/events/new">+ Add event</Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border" role="status" /></div>
      ) : events.length === 0 ? (
        <div className="card card-body text-center py-5">
          <p className="mb-3">You haven't posted any events yet.</p>
          <div><Link className="btn btn-primary" to="/owner/events/new">Post your first event</Link></div>
        </div>
      ) : (
        <div className="table-responsive card">
          <table className="table align-middle mb-0">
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
                    <span className="badge bg-info text-dark me-1">{typeLabel(e.type)}</span>
                    {e.language && <span className="badge bg-light text-dark border">{e.language}</span>}
                  </td>
                  <td>
                    <div>{formatDateTime(e.dateTime)}</div>
                    <small className="text-muted">{e.venue}</small>
                  </td>
                  <td className="text-end">₹{e.price}</td>
                  <td className="text-end">{e.rows * e.seatsPerRow}</td>
                  <td className="text-end text-nowrap">
                    <Link className="btn btn-sm btn-outline-primary me-2" to={`/owner/events/${e.id}/bookings`}>Bookings</Link>
                    <Link className="btn btn-sm btn-outline-secondary me-2" to={`/owner/events/${e.id}/edit`}>Edit</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(e)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
