import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEvent } from "./userApi";
import { formatDateTime, imageSrc, TYPE_LABEL } from "./helpers";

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
      <div className="container py-4" style={{ textAlign: "left" }}>
        <div className="alert alert-danger">{error}</div>
        <Link to="/">Back to events</Link>
      </div>
    );
  if (!event) return <div className="container py-4">Loading...</div>;

  return (
    <div className="container py-4" style={{ textAlign: "left" }}>
      <Link to="/" className="text-decoration-none">&larr; All events</Link>
      <div className="row mt-3 g-4">
        <div className="col-md-4">
          <img
            src={imageSrc(event.imagePath)}
            alt={event.title}
            className="img-fluid rounded shadow-sm w-100"
          />
        </div>
        <div className="col-md-8">
          <span className="badge bg-secondary mb-2">{TYPE_LABEL[event.type]}</span>
          <h2>{event.title}</h2>
          <p className="text-muted mb-1">Language: {event.language}</p>
          <p className="mb-1"><strong>Venue:</strong> {event.venue}</p>
          <p className="mb-1"><strong>When:</strong> {formatDateTime(event.dateTime)}</p>
          <p className="mb-3"><strong>Price:</strong> ₹{event.price} per seat</p>
          <p>{event.description}</p>
          <button className="btn btn-danger btn-lg mt-2" onClick={bookSeats}>
            Book seats
          </button>
        </div>
      </div>
    </div>
  );
}