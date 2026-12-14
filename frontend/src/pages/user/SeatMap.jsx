import { seatLabelsFor } from "./helpers";

export default function SeatMap({ rows, seatsPerRow, bookedSeats = [], selected = [], onToggle }) {
  const grid = seatLabelsFor(rows, seatsPerRow);

  return (
    <div>
      <div className="text-center mb-4">
        <div
          style={{ background: "#adb5bd", height: 8, borderRadius: 4, width: "70%", margin: "0 auto" }}
        />
        <small className="text-muted">SCREEN / STAGE THIS SIDE</small>
      </div>

      <div className="d-flex flex-column align-items-center gap-2" style={{ overflowX: "auto" }}>
        {grid.map((row) => (
          <div key={row[0]} className="d-flex align-items-center gap-1">
            <span className="fw-bold text-muted" style={{ width: 22 }}>
              {row[0][0]}
            </span>
            {row.map((label) => {
              const booked = bookedSeats.includes(label);
              const isSelected = selected.includes(label);
              const cls = booked
                ? "btn-secondary"
                : isSelected
                ? "btn-success"
                : "btn-outline-success";
              return (
                <button
                  key={label}
                  type="button"
                  title={label + (booked ? " (booked)" : "")}
                  disabled={booked}
                  onClick={() => onToggle(label)}
                  className={"btn " + cls}
                  style={{ width: 36, height: 36, padding: 0, fontSize: 12 }}
                >
                  {label.slice(1)}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center gap-4 mt-4 small">
        <span><span className="badge border border-success text-success">&nbsp;&nbsp;</span> Available</span>
        <span><span className="badge bg-success">&nbsp;&nbsp;</span> Selected</span>
        <span><span className="badge bg-secondary">&nbsp;&nbsp;</span> Booked</span>
      </div>
    </div>
  );
}