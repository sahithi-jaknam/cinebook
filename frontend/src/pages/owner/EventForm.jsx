import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createEvent, getMyEvent, updateEvent } from "../../api/ownerApi";
import { errorMessage, imageUrl } from "../../api/axios";
import { EVENT_TYPES } from "./eventLabels";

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

  function onImageChange(e) {
    const file = e.target.files[0];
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
    return <div className="text-center py-5"><div className="spinner-border" role="status" /></div>;
  }

  const totalSeats = (Number(form.rows) || 0) * (Number(form.seatsPerRow) || 0);

  return (
    <>
      <h2 className="mb-3">{isEdit ? "Edit event" : "Add a new event"}</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSubmit} className="card card-body shadow-sm">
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
            <input id="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif"
                   className="form-control mb-3" onChange={onImageChange} />
            {preview ? (
              <img className="poster-preview w-100" src={preview} alt="Poster preview" />
            ) : (
              <div className="border rounded text-muted text-center py-5">No image selected</div>
            )}
          </div>
        </div>

        <div className="mt-4 d-flex gap-2">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save changes" : "Create event"}
          </button>
          <Link className="btn btn-outline-secondary" to="/owner/dashboard">Cancel</Link>
        </div>
      </form>
    </>
  );
}
