import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "./userApi";
import { formatDateTime, imageSrc, TYPE_LABEL } from "./helpers";

const FILTERS = [
  { value: "", label: "All" },
  { value: "MOVIE", label: "Movies" },
  { value: "COMEDY_SHOW", label: "Comedy" },
  { value: "OTHER", label: "Other" },
];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getEvents({ type, q })
      .then(setEvents)
      .catch(() => setError("Could not load events"))
      .finally(() => setLoading(false));
  }, [type, q]);

  return (
    <div className="container py-4" style={{ textAlign: "left" }}>
      <h2 className="mb-3">Now Showing</h2>

      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <div className="btn-group flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={"btn " + (type === f.value ? "btn-dark" : "btn-outline-dark")}
                onClick={() => setType(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by title..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p>Loading...</p>}
      {!loading && !error && events.length === 0 && <p>No events found.</p>}

      <div className="row g-4">
        {events.map((e) => (
          <div className="col-6 col-md-4 col-lg-3" key={e.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={imageSrc(e.imagePath)}
                className="card-img-top"
                alt={e.title}
                style={{ height: 300, objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <span className="badge bg-secondary align-self-start mb-2">
                  {TYPE_LABEL[e.type]}
                </span>
                <h6 className="card-title">{e.title}</h6>
                <small className="text-muted">{formatDateTime(e.dateTime)}</small>
                <small className="text-muted">{e.venue}</small>
                <div className="mt-auto pt-2 d-flex justify-content-between align-items-center">
                  <strong>₹{e.price}</strong>
                  <Link to={"/events/" + e.id} className="btn btn-sm btn-danger">
                    View
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}