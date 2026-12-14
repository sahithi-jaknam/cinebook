import { Popcorn, TicketArt, FilmReel } from "../../components/Illustrations";
import "./auth.css";

// Split layout: animated gradient + illustration on the left, form on the right.
export default function AuthLayout({ title, tagline, children }) {
  return (
    <div className="cb-auth">
      <aside className="cb-auth-art cb-animated-gradient">
        <div>
          <span className="cb-auth-eyebrow">
            🎟️ CineBook
          </span>
          <h2 className="mt-3">{title}</h2>
          <p className="mb-0">{tagline}</p>
        </div>
        <div className="cb-auth-illu" aria-hidden="true">
          <FilmReel className="cb-float" style={{ width: 90 }} />
          <TicketArt className="cb-float" style={{ width: 160 }} />
          <Popcorn className="cb-float" style={{ width: 80 }} />
        </div>
      </aside>
      <div className="cb-auth-form-wrap">
        <div className="cb-auth-card cb-glass">{children}</div>
      </div>
    </div>
  );
}
