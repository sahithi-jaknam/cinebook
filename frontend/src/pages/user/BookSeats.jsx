import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { createBooking, getEvent, getSeats } from "./userApi";
import { formatDateTime } from "./helpers";
import SeatMap from "./SeatMap";
import { CheckBurst } from "../../components/Illustrations";
import "./user.css";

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
      <div className="cb-page">
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <div className="cb-card p-4">
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "40%", height: "1.4rem" }} />
            <div className="cb-skeleton cb-skeleton-line" style={{ width: "25%" }} />
            <div className="cb-skeleton mt-4" style={{ height: 260 }} />
          </div>
        )}
      </div>
    );

  return (
    <div className="cb-page">
      <Link to={"/events/" + id} className="cb-back-link">&larr; Back to event</Link>
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mt-2 mb-3">
        <div>
          <h2 className="mb-1">{event.title}</h2>
          <p className="text-muted mb-0">{event.venue} &middot; {formatDateTime(event.dateTime)}</p>
        </div>
        <div className="cb-steps text-muted small">
          <span className={step === "select" ? "active" : "done"}>1. Seats</span>
          <span className={step === "pay" ? "active" : step === "done" ? "done" : ""}>2. Pay</span>
          <span className={step === "done" ? "active" : ""}>3. Ticket</span>
        </div>
      </div>

      {error && <div className="alert alert-danger cb-shake" key={error}>{error}</div>}

      {step === "select" && (
        <>
          <div className="cb-card">
            <SeatMap
              rows={seatInfo.rows}
              seatsPerRow={seatInfo.seatsPerRow}
              bookedSeats={seatInfo.bookedSeats}
              selected={selected}
              onToggle={toggle}
            />
          </div>
          <div className="cb-summary cb-glass">
            <div>
              <div className="text-muted small">
                {selected.length ? selected.length + " seat" + (selected.length > 1 ? "s" : "") + " selected" : "No seats selected"}
                {" "}&middot; ₹{seatInfo.price} each
              </div>
              <div className="cb-summary-seats">
                {selected.length
                  ? selected.map((s) => <span key={s} className="badge bg-danger">{s}</span>)
                  : <span className="text-muted small">Tap a green seat to select it</span>}
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="text-end">
                <div className="text-muted small">Total</div>
                <div className="cb-summary-total">₹{total}</div>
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
        <div className="cb-card cb-pay-card cb-fade-up">
          <h4 className="mb-3">Confirm and pay</h4>
          <div className="cb-pay-row"><span>Event</span><strong className="text-end">{event.title}</strong></div>
          <div className="cb-pay-row"><span>Seats</span><strong className="text-end">{selected.join(", ")}</strong></div>
          <div className="cb-pay-row"><span>Price</span><span>{selected.length} × ₹{seatInfo.price}</span></div>
          <div className="cb-pay-row align-items-center"><span>Amount</span><span className="cb-pay-total">₹{total}</span></div>
          <div className="cb-card-mock cb-animated-gradient" aria-hidden="true">
            <div className="small mb-2" style={{ letterSpacing: "0.2em", opacity: 0.8 }}>CINEBOOK PAY</div>
            <div>4242 4242 4242 4242</div>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary" disabled={paying} onClick={() => setStep("select")}>
              Back
            </button>
            <button className="btn btn-success flex-grow-1" disabled={paying} onClick={payNow}>
              {paying ? (
                <><span className="spinner-border spinner-border-sm me-2" role="status" />Processing...</>
              ) : (
                "Pay now ₹" + total
              )}
            </button>
          </div>
          <small className="text-muted d-block mt-3 text-center">This is a mock payment, no money is charged.</small>
        </div>
      )}

      {step === "done" && booking && (
        <div className="py-2">
          <CheckBurst />
          <h3 className="text-center mb-1">Booking confirmed! 🎉</h3>
          <p className="text-center text-muted mb-4">Enjoy the show. Your ticket is below.</p>
          <div className="cb-ticket">
            <div className="cb-ticket-head cb-animated-gradient">
              <div className="cb-ticket-label" style={{ color: "rgba(255,255,255,.75)" }}>CineBook ticket</div>
              <h4 className="mb-0 mt-1">{event.title}</h4>
            </div>
            <div className="cb-ticket-body">
              <div className="row g-3">
                <div className="col-6"><div className="cb-ticket-label">Booking</div><div className="cb-ticket-value">#{booking.id}</div></div>
                <div className="col-6"><div className="cb-ticket-label">Paid</div><div className="cb-ticket-value">₹{booking.totalAmount}</div></div>
                <div className="col-12"><div className="cb-ticket-label">When</div><div className="cb-ticket-value">{formatDateTime(event.dateTime)}</div></div>
                <div className="col-12"><div className="cb-ticket-label">Where</div><div className="cb-ticket-value">{event.venue}</div></div>
                <div className="col-12"><div className="cb-ticket-label">Seats</div><div className="cb-ticket-value">{booking.seats.join(", ")}</div></div>
              </div>
            </div>
            <div className="cb-ticket-tear" />
            <div className="cb-ticket-body">
              <div className="cb-barcode" />
            </div>
          </div>
          <div className="d-flex justify-content-center gap-2 mt-4">
            <Link to="/my-bookings" className="btn btn-danger">My bookings</Link>
            <Link to="/" className="btn btn-outline-secondary">Home</Link>
          </div>
        </div>
      )}
    </div>
  );
}
