import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi } from "../../api/authApi";
import { errorMessage } from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "./AuthLayout";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [errorCount, setErrorCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginApi(form);
      login(data);
      navigate(data.role === "OWNER" ? "/owner/dashboard" : "/", { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Login failed"));
      setErrorCount((c) => c + 1);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Welcome back to the show." tagline="Log in to grab your seats or manage your events.">
      <h3 className="mb-1">Login</h3>
      <p className="text-muted mb-4">Good to see you again.</p>
      {error && <div key={errorCount} className="alert alert-danger py-2 cb-shake" role="alert">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className="form-control" autoComplete="email"
                 placeholder="you@example.com" value={form.email} onChange={onChange} required autoFocus />
        </div>
        <div className="mb-4">
          <label className="form-label" htmlFor="password">Password</label>
          <div className="cb-pw">
            <input id="password" name="password" type={showPw ? "text" : "password"} className="form-control"
                   autoComplete="current-password" placeholder="••••••" value={form.password} onChange={onChange} required />
            <button type="button" className="cb-pw-toggle" onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? "Hide password" : "Show password"}>
              {showPw ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
          {loading ? <><span className="spinner-border spinner-border-sm me-2" role="status" />Logging in...</> : "Login"}
        </button>
      </form>
      <p className="text-center text-muted mt-4 mb-0">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
