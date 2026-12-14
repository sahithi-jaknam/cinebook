import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEvent } from "./userApi";
import { formatDateTime, imageSrc, TYPE_LABEL } from "./helpers";
import "./user.css";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEvent(id)
      .then(setEvent)
      .catch(() => setError("Event not found"));
  }, [id]);

  const bookSeats = () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
    navigate("/events/" + event.id + "/seats");
  };

  if (error)
    return (
      <div className="cb-page">
        <div className="cb-card cb-empty">
          <h5>{error}</h5>
          <Link to="/" className="btn btn-outline-secondary mt-2">Back to events</Link>
        </div>
      </div>
    );
  if (!event)
    return (
      <div className="cb-page">
        <div className="row g-4">
          <div className="col-md-4"><div className="cb-skeleton" style={{ aspectRatio: "2 / 3" }} /></div>
          <div className="col-md-8">
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "20%" }} />
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "60%", height: "2rem" }} />
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "45%" }} />
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "50%" }} />
          </div>
        </div>
      </div>
    );

  const poster = imageSrc(event.imagePath);

  return (
    <div className="cb-page">
      <Link to="/" className="cb-back-link">&larr; All events</Link>
      <section className="cb-detail mt-3">
        <div className="cb-detail-backdrop" style={{ backgroundImage: `url("${poster}")` }} aria-hidden="true" />
        <div className="row g-4 g-lg-5 align-items-center position-relative">
          <div className="col-sm-5 col-md-4">
            <img src={poster} alt={event.title} className="cb-detail-poster" />
          </div>
          <div className="col-sm-7 col-md-8">
            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge bg-danger">{TYPE_LABEL[event.type]}</span>
              {event.language && <span className="badge bg-secondary">{event.language}</span>}
            </div>
            <h1 className="cb-detail-title">{event.title}</h1>
            <div className="cb-detail-facts">
              <div><span>When</span><strong>{formatDateTime(event.dateTime)}</strong></div>
              <div><span>Venue</span><strong>{event.venue}</strong></div>
              <div><span>Language</span><strong>{event.language || "—"}</strong></div>
              <div><span>Price</span><strong className="cb-detail-price">₹{event.price} <small>per seat</small></strong></div>
            </div>
            {event.description && <p className="cb-detail-desc">{event.description}</p>}
            <button className="btn btn-danger btn-lg px-4 mt-2 cb-book-btn" onClick={bookSeats}>
              🎟️ Book tickets
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
