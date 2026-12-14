import { seatLabelsFor } from "./helpers";
import "./seats.css";

export default function SeatMap({ rows, seatsPerRow, bookedSeats = [], selected = [], onToggle }) {
  const grid = seatLabelsFor(rows, seatsPerRow);

  return (
    <div className="cb-seatmap">
      <div className="cb-screen" aria-hidden="true">
        <div className="cb-screen-curve" />
        <div className="cb-screen-label">SCREEN / STAGE THIS SIDE</div>
      </div>

      <div className="cb-seat-scroll">
        <div className="cb-seat-grid">
          {grid.map((row) => (
            <div key={row[0]} className="cb-seat-row">
              <span className="cb-row-label">{row[0][0]}</span>
              {row.map((label) => {
                const booked = bookedSeats.includes(label);
                const isSelected = selected.includes(label);
                const cls = booked ? " booked" : isSelected ? " selected" : "";
                return (
                  <button
                    key={label}
                    type="button"
                    title={label + (booked ? " (booked)" : "")}
                    aria-label={"Seat " + label + (booked ? ", booked" : isSelected ? ", selected" : "")}
                    aria-pressed={isSelected}
                    disabled={booked}
                    onClick={() => onToggle(label)}
                    className={"cb-seat" + cls}
                  >
                    {label.slice(1)}
                  </button>
                );
              })}
              <span className="cb-row-label">{row[0][0]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="cb-legend">
        <span><i className="cb-seat-dot" /> Available</span>
        <span><i className="cb-seat-dot selected" /> Selected</span>
        <span><i className="cb-seat-dot booked" /> Booked</span>
      </div>
    </div>
  );
}
