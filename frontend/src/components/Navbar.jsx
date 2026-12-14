import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isLoggedIn, isOwner, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const link = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎬 CineBook</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-label="Toggle navigation"
          onClick={() => document.getElementById("mainNav")?.classList.toggle("show")}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><NavLink className={link} to="/" end>Home</NavLink></li>
            {isLoggedIn && !isOwner && (
              <li className="nav-item"><NavLink className={link} to="/my-bookings">My Bookings</NavLink></li>
            )}
            {isOwner && (
              <>
                <li className="nav-item"><NavLink className={link} to="/owner/dashboard">Dashboard</NavLink></li>
                <li className="nav-item"><NavLink className={link} to="/owner/events/new">Add Event</NavLink></li>
              </>
            )}
          </ul>

          <ul className="navbar-nav align-items-md-center">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <span className="navbar-text me-3">
                    Hi, {user.name} <span className="badge bg-secondary">{user.role}</span>
                  </span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item"><NavLink className={link} to="/login">Login</NavLink></li>
                <li className="nav-item"><NavLink className={link} to="/signup">Signup</NavLink></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
