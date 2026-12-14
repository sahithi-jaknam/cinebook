import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi, signup } from "../../api/authApi";
import { errorMessage } from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "./AuthLayout";

const ROLES = [
  { value: "USER", id: "role-user", icon: "🎟️", title: "Book tickets", desc: "Find events and pick your seats" },
  { value: "OWNER", id: "role-owner", icon: "🎬", title: "Host events", desc: "Post shows and track bookings" },
];

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [errorCount, setErrorCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const fail = (msg) => { setError(msg); setErrorCount((c) => c + 1); };

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      fail("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await signup(form);
      // log straight in after signing up
      const data = await loginApi({ email: form.email, password: form.password });
      login(data);
      navigate(data.role === "OWNER" ? "/owner/dashboard" : "/", { replace: true });
    } catch (err) {
      fail(errorMessage(err, "Signup failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Lights, camera, booking." tagline="Create a free account to book the best seats, or to host your own shows.">
      <h3 className="mb-1">Create an account</h3>
      <p className="text-muted mb-4">It takes less than a minute.</p>
      {error && <div key={errorCount} className="alert alert-danger py-2 cb-shake" role="alert">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label d-block">I want to</label>
          <div className="cb-roles" role="radiogroup">
            {ROLES.map((r) => (
              <div key={r.value}>
                <input type="radio" className="btn-check" name="role" id={r.id} value={r.value}
                       checked={form.role === r.value} onChange={onChange} />
                <label className="cb-role h-100" htmlFor={r.id}>
                  <span className="cb-role-icon" aria-hidden="true">{r.icon}</span>
                  <span className="cb-role-title">{r.title}</span>
                  <span className="cb-role-desc">{r.desc}</span>
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="name">Name</label>
          <input id="name" name="name" className="form-control" autoComplete="name" placeholder="Your name"
                 value={form.name} onChange={onChange} required autoFocus />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className="form-control" autoComplete="email"
                 placeholder="you@example.com" value={form.email} onChange={onChange} required />
        </div>
        <div className="mb-4">
          <label className="form-label" htmlFor="password">Password</label>
          <div className="cb-pw">
            <input id="password" name="password" type={showPw ? "text" : "password"} className="form-control"
                   autoComplete="new-password" placeholder="At least 6 characters"
                   value={form.password} onChange={onChange} required minLength={6} />
            <button type="button" className="cb-pw-toggle" onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? "Hide password" : "Show password"}>
              {showPw ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
          {loading ? <><span className="spinner-border spinner-border-sm me-2" role="status" />Creating account...</> : "Sign up"}
        </button>
      </form>
      <p className="text-center text-muted mt-4 mb-0">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}
