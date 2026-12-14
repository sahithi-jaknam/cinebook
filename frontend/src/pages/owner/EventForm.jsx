import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createEvent, getMyEvent, updateEvent } from "../../api/ownerApi";
import { errorMessage, imageUrl } from "../../api/axios";
import { EVENT_TYPES, formatDateTime, typeLabel } from "./eventLabels";
import { PLACEHOLDER_POSTER } from "../user/helpers";
import "./owner.css";
import "../user/user.css";

const EMPTY = {
  title: "", type: "MOVIE", description: "", language: "", venue: "",
  dateTime: "", price: "", rows: 5, seatsPerRow: 10,
};
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

// Used for both /owner/events/new and /owner/events/:id/edit
export default function EventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  // Edit mode: load the existing event into the form.
  useEffect(() => {
    if (!isEdit) return;
    getMyEvent(id)
      .then((e) => {
        setForm({
          title: e.title, type: e.type, description: e.description ?? "", language: e.language ?? "",
          venue: e.venue ?? "", dateTime: (e.dateTime ?? "").slice(0, 16), price: e.price,
          rows: e.rows, seatsPerRow: e.seatsPerRow,
        });
        setPreview(imageUrl(e.imagePath));
      })
      .catch((err) => setError(errorMessage(err, "Could not load the event")))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  // Free the temporary object URL of a picked file.
  useEffect(() => {
    return () => { if (preview.startsWith("blob:")) URL.revokeObjectURL(preview); };
  }, [preview]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onImageChange = (e) => pickImage(e.target.files[0]);

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    pickImage(e.dataTransfer.files[0]);
  }

  function pickImage(file) {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WEBP or GIF)");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image must be 5 MB or smaller");
      return;
    }
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!isEdit && !imageFile) {
      setError("Please choose a poster image");
      return;
    }
    setSaving(true);
    try {
      if (isEdit) await updateEvent(id, form, imageFile);
      else await createEvent(form, imageFile);
      navigate("/owner/dashboard");
    } catch (err) {
      setError(errorMessage(err, "Could not save the event"));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="cb-page">
        <div className="cb-skeleton cb-skeleton-line" style={{ width: "25%", height: "2rem" }} />
        <div className="cb-skeleton mt-3" style={{ height: 420 }} />
      </div>
    );
  }

  const totalSeats = (Number(form.rows) || 0) * (Number(form.seatsPerRow) || 0);

  return (
    <div className="cb-page">
      <Link to="/owner/dashboard" className="cb-back-link">&larr; Back to dashboard</Link>
      <h2 className="cb-section-title mt-2 mb-3">{isEdit ? "Edit event" : "Add a new event"}</h2>
      {error && <div key={error} className="alert alert-danger cb-shake">{error}</div>}

      <form onSubmit={onSubmit} className="cb-card p-3 p-md-4">
        <div className="row g-4">
          <div className="col-md-8">
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="title">Title</label>
                <input id="title" name="title" className="form-control" value={form.title} onChange={onChange} required />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="type">Type</label>
                <select id="type" name="type" className="form-select" value={form.type} onChange={onChange}>
                  {EVENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="language">Language</label>
                <input id="language" name="language" className="form-control" value={form.language}
                       onChange={onChange} placeholder="e.g. English" />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="description">Description</label>
                <textarea id="description" name="description" rows={3} className="form-control"
                          value={form.description} onChange={onChange} maxLength={2000} />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="venue">Venue</label>
                <input id="venue" name="venue" className="form-control" value={form.venue} onChange={onChange} required />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="dateTime">Date &amp; time</label>
                <input id="dateTime" name="dateTime" type="datetime-local" className="form-control"
                       value={form.dateTime} onChange={onChange} required />
              </div>
              <div className="col-sm-4">
                <label className="form-label" htmlFor="price">Ticket price (₹)</label>
                <input id="price" name="price" type="number" min="0" step="0.01" className="form-control"
                       value={form.price} onChange={onChange} required />
              </div>
              <div className="col-sm-4">
                <label className="form-label" htmlFor="rows">Rows (A–Z)</label>
                <input id="rows" name="rows" type="number" min="1" max="26" className="form-control"
                       value={form.rows} onChange={onChange} required />
              </div>
              <div className="col-sm-4">
                <label className="form-label" htmlFor="seatsPerRow">Seats per row</label>
                <input id="seatsPerRow" name="seatsPerRow" type="number" min="1" max="50" className="form-control"
                       value={form.seatsPerRow} onChange={onChange} required />
              </div>
              <div className="col-12 form-text mt-1">Total seats: {totalSeats}</div>
            </div>
          </div>

          <div className="col-md-4">
            <label className="form-label" htmlFor="image">
              Poster image {isEdit && <small className="text-muted">(leave empty to keep current)</small>}
            </label>
            <div
              className={"cb-drop" + (dragging ? " dragging" : "")}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <input id="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={onImageChange} />
              <div className="cb-drop-icon" aria-hidden="true">🖼️</div>
              <div className="fw-semibold mt-2">{imageFile ? imageFile.name : "Drag & drop a poster"}</div>
              <small className="text-muted">or click to browse · JPG, PNG, WEBP, GIF · max 5 MB</small>
            </div>

            <div className="cb-preview-label">Live preview</div>
            <div className="cb-preview-card">
              <article className="cb-event-card">
                <div className="cb-poster">
                  <img src={preview || PLACEHOLDER_POSTER} alt="Poster preview" />
                  <span className="badge cb-type">{typeLabel(form.type)}</span>
                  {form.price !== "" && <span className="cb-price">₹{form.price}</span>}
                </div>
                <div className="cb-event-body">
                  <h3 className="cb-event-title">{form.title || "Event title"}</h3>
                  <span className="cb-event-meta">{form.dateTime ? formatDateTime(form.dateTime) : "Date & time"}</span>
                  <span className="cb-event-meta text-truncate">{form.venue || "Venue"}</span>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div className="mt-4 d-flex gap-2">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save changes" : "Create event"}
          </button>
          <Link className="btn btn-outline-secondary" to="/owner/dashboard">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
