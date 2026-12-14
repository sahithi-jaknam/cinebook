import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "./userApi";
import { formatDateTime, imageSrc, TYPE_LABEL } from "./helpers";
import { EmptyReel, Popcorn, TicketArt } from "../../components/Illustrations";
import "./user.css";

const FILTERS = [
  { value: "", label: "All" },
  { value: "MOVIE", label: "Movies" },
  { value: "COMEDY_SHOW", label: "Comedy" },
  { value: "OTHER", label: "Other" },
];

const LANGUAGES = ["English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam"];

const CalendarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M2 7h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.5" /></svg>
);
const PinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.5 5-8.5a5 5 0 0 0-10 0C3 10.5 8 15 8 15z" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="8" cy="6.5" r="1.8" fill="currentColor" /></svg>
);

function SkeletonCard() {
  return (
    <div className="col-6 col-md-4 col-lg-3">
      <div className="cb-event-card">
        <div className="cb-skeleton" style={{ aspectRatio: "2 / 3", borderRadius: 0 }} />
        <div className="cb-event-body">
          <div className="cb-skeleton cb-skeleton-line" style={{ width: "80%" }} />
          <div className="cb-skeleton cb-skeleton-line" style={{ width: "55%" }} />
          <div className="cb-skeleton cb-skeleton-line" style={{ width: "40%" }} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [events, setEvents] = useState([]);
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getEvents({ type, q, language })
      .then(setEvents)
      .catch(() => setError("Could not load events"))
      .finally(() => setLoading(false));
  }, [type, q, language]);

  return (
    <div className="cb-page">
      <section className="cb-hero cb-animated-gradient cb-fade-in">
        <span className="cb-hero-eyebrow">🎬 Now booking</span>
        <h1>Your best seat is waiting.</h1>
        <p>Movies, stand-up comedy and live events near you. Pick your seats and book in seconds.</p>
        <div className="cb-hero-art d-none d-sm-flex">
          <TicketArt className="cb-float" style={{ width: 150 }} />
          <Popcorn className="cb-float" style={{ width: 96 }} />
        </div>
      </section>

      <div className="d-flex align-items-end justify-content-between mb-3">
        <h2 className="cb-section-title mb-0">Now Showing</h2>
        {!loading && !error && (
          <small className="text-muted">{events.length} event{events.length === 1 ? "" : "s"}</small>
        )}
      </div>

      <div className="cb-filterbar cb-card">
        <div className="cb-search">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <input
            className="form-control"
            placeholder="Search by title..."
            aria-label="Search by title"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="cb-chips" role="group" aria-label="Event type">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className={"cb-chip" + (type === f.value ? " active" : "")}
              aria-pressed={type === f.value}
              onClick={() => setType(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <select
          className="form-select cb-lang"
          aria-label="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">All languages</option>
          {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="row g-3 g-md-4">
          {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : !error && events.length === 0 ? (
        <div className="cb-card cb-empty cb-fade-in">
          <EmptyReel />
          <h5>No events found</h5>
          <p className="mb-0">Try another search, type or language.</p>
        </div>
      ) : (
        <div className="row g-3 g-md-4 cb-stagger">
          {events.map((e) => (
            <div className="col-6 col-md-4 col-lg-3" key={e.id}>
              <article className="card cb-event-card cb-hover-lift">
                <div className="cb-poster">
                  <img src={imageSrc(e.imagePath)} alt={e.title} loading="lazy" />
                  <span className="badge cb-type">{TYPE_LABEL[e.type]}</span>
                  <span className="cb-price">₹{e.price}</span>
                </div>
                <div className="cb-event-body">
                  <h3 className="cb-event-title">{e.title}</h3>
                  <span className="cb-event-meta"><CalendarIcon />{formatDateTime(e.dateTime)}</span>
                  <span className="cb-event-meta text-truncate"><PinIcon />{e.venue}</span>
                  <div className="cb-view-btn">
                    <Link to={"/events/" + e.id} className="btn btn-sm btn-danger w-100 stretched-link">
                      View
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
