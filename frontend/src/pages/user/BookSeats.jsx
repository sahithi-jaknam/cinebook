import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { createBooking, getEvent, getSeats } from "./userApi";
import { formatDateTime } from "./helpers";
import SeatMap from "./SeatMap";

const MAX_SEATS = 10;

export default function BookSeats() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [seatInfo, setSeatInfo] = useState(null);
  const [selected, setSelected] = useState([]);
  const [step, setStep] = useState("select"); // select -> pay -> done
  const [booking, setBooking] = useState(null);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const loadSeats = () => getSeats(id).then(setSeatInfo);

  useEffect(() => {
    Promise.all([getEvent(id), getSeats(id)])
      .then(([e, s]) => {
        setEvent(e);
        setSeatInfo(s);
      })
      .catch(() => setError("Could not load this event"));
  }, [id]);

  const toggle = (label) => {
    setError("");
    setSelected((prev) => {
      if (prev.includes(label)) return prev.filter((s) => s !== label);
      if (prev.length >= MAX_SEATS) {
        setError("You can book at most " + MAX_SEATS + " seats at a time");
        return prev;
      }
      return [...prev, label].sort();
    });
  };

  const total = selected.length * (seatInfo ? seatInfo.price : 0);

  const payNow = async () => {
    setPaying(true);
    setError("");
    await new Promise((r) => setTimeout(r, 1000)); // mock payment delay
    try {
      const b = await createBooking(id, selected);
      setBooking(b);
      setStep("done");
    } catch (err) {
      const status = err.status || err.response?.status;
      if (status === 409) {
        setError("Sorry, some of those seats were just booked by someone else. Please pick different seats.");
        setSelected([]);
        await loadSeats();
        setStep("select");
      } else if (status === 401) {
        setError("Please log in again to complete your booking.");
      } else {
        setError("Payment failed. Please try again.");
      }
    } finally {
      setPaying(false);
    }
  };

  if (!event || !seatInfo)
    return (
      <div className="container py-4" style={{ textAlign: "left" }}>
        {error ? <div className="alert alert-danger">{error}</div> : "Loading..."}
      </div>
    );

  return (
    <div className="container py-4" style={{ textAlign: "left" }}>
      <Link to={"/events/" + id} className="text-decoration-none">&larr; Back to event</Link>
      <h3 className="mt-2">{event.title}</h3>
      <p className="text-muted">{event.venue} &middot; {formatDateTime(event.dateTime)}</p>

      {error && <div className="alert alert-danger">{error}</div>}

      {step === "select" && (
        <>
          <SeatMap
            rows={seatInfo.rows}
            seatsPerRow={seatInfo.seatsPerRow}
            bookedSeats={seatInfo.bookedSeats}
            selected={selected}
            onToggle={toggle}
          />
          <div className="card mt-4">
            <div className="card-body d-flex flex-wrap justify-content-between align-items-center gap-3">
              <div>
                <div><strong>Seats:</strong> {selected.length ? selected.join(", ") : "none selected"}</div>
                <div>
                  <strong>Total:</strong> ₹{total}{" "}
                  <small className="text-muted">({selected.length} × ₹{seatInfo.price})</small>
                </div>
              </div>
              <button
                className="btn btn-danger btn-lg"
                disabled={selected.length === 0}
                onClick={() => setStep("pay")}
              >
                Proceed to pay
              </button>
            </div>
          </div>
        </>
      )}

      {step === "pay" && (
        <div className="card mx-auto" style={{ maxWidth: 480 }}>
          <div className="card-body">
            <h5 className="card-title">Confirm and pay</h5>
            <p className="mb-1"><strong>Event:</strong> {event.title}</p>
            <p className="mb-1"><strong>Seats:</strong> {selected.join(", ")}</p>
            <p className="mb-3"><strong>Amount:</strong> ₹{total}</p>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary" disabled={paying} onClick={() => setStep("select")}>
                Back
              </button>
              <button className="btn btn-success flex-grow-1" disabled={paying} onClick={payNow}>
                {paying ? "Processing..." : "Pay now ₹" + total}
              </button>
            </div>
            <small className="text-muted d-block mt-2">This is a mock payment, no money is charged.</small>
          </div>
        </div>
      )}

      {step === "done" && booking && (
        <div className="card mx-auto border-success" style={{ maxWidth: 480 }}>
          <div className="card-body text-center">
            <h4 className="text-success">Booking confirmed! 🎉</h4>
            <p className="mb-1">Booking #{booking.id}</p>
            <p className="mb-1"><strong>{event.title}</strong></p>
            <p className="mb-1">Seats: {booking.seats.join(", ")}</p>
            <p className="mb-3">Paid: ₹{booking.totalAmount}</p>
            <Link to="/my-bookings" className="btn btn-danger me-2">My bookings</Link>
            <Link to="/" className="btn btn-outline-dark">Home</Link>
          </div>
        </div>
      )}
    </div>
  );
}