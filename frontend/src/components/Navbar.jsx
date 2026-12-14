import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ClapperboardLogo } from "./Illustrations";
import "./Navbar.css";

export default function Navbar() {
  const { user, isLoggedIn, isOwner, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Menus remember the page they were opened on, so they close automatically on navigation.
  const [menuPath, setMenuPath] = useState(null);
  const [userPath, setUserPath] = useState(null);
  const menuOpen = menuPath === location.pathname;
  const userOpen = userPath === location.pathname;
  const setMenuOpen = (open) => setMenuPath(open ? location.pathname : null);
  const setUserOpen = (open) => setUserPath(open ? location.pathname : null);
  const userRef = useRef(null);

  // close the user dropdown when clicking outside it
  useEffect(() => {
    if (!userOpen) return;
    const onDown = (e) => { if (userRef.current && !userRef.current.contains(e.target)) setUserPath(null); };
    const onKey = (e) => { if (e.key === "Escape") setUserPath(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [userOpen]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const link = ({ isActive }) => "nav-link cb-nav-link" + (isActive ? " active" : "");
  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <nav className="navbar navbar-expand-md cb-navbar sticky-top mb-4">
      <div className="container">
        <Link className="navbar-brand cb-brand" to="/">
          <ClapperboardLogo />
          <span>Cine<span className="cb-brand-accent">Book</span></span>
        </Link>

        <button
          className={"navbar-toggler cb-toggler" + (menuOpen ? " open" : "")}
          type="button"
          aria-controls="mainNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>

        <div className={"collapse navbar-collapse" + (menuOpen ? " show" : "")} id="mainNav">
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

          <ul className="navbar-nav align-items-md-center gap-2">
            {isLoggedIn ? (
              <li className="nav-item cb-user" ref={userRef}>
                <button
                  type="button"
                  className="cb-user-btn"
                  aria-haspopup="menu"
                  aria-expanded={userOpen}
                  onClick={() => setUserOpen(!userOpen)}
                >
                  <span className="cb-avatar">{initial}</span>
                  <span className="cb-user-name">{user.name}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="cb-caret">
                    <path d="M2 4 L6 8 L10 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <div className={"dropdown-menu dropdown-menu-end cb-user-menu" + (userOpen ? " show" : "")} role="menu">
                  <div className="px-3 py-2">
                    <div className="fw-semibold text-white">{user.name}</div>
                    <span className={"badge mt-1 " + (isOwner ? "bg-info" : "bg-secondary")}>{user.role}</span>
                  </div>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item text-danger-emphasis" role="menuitem" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </li>
            ) : (
              <>
                <li className="nav-item"><NavLink className={link} to="/login">Login</NavLink></li>
                <li className="nav-item">
                  <Link className="btn btn-primary btn-sm px-3" to="/signup">Signup</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
