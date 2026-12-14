import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi, signup } from "../../api/authApi";
import { errorMessage } from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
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
      setError(errorMessage(err, "Signup failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-sm-10 col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title mb-4 text-center">Create an account</h3>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <form onSubmit={onSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="name">Name</label>
                <input id="name" name="name" className="form-control"
                       value={form.name} onChange={onChange} required autoFocus />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" className="form-control"
                       value={form.email} onChange={onChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="password">Password</label>
                <input id="password" name="password" type="password" className="form-control"
                       value={form.password} onChange={onChange} required minLength={6} />
                <div className="form-text">At least 6 characters.</div>
              </div>
              <div className="mb-4">
                <label className="form-label d-block">I want to</label>
                <div className="btn-group w-100" role="group">
                  <input type="radio" className="btn-check" name="role" id="role-user" value="USER"
                         checked={form.role === "USER"} onChange={onChange} />
                  <label className="btn btn-outline-primary" htmlFor="role-user">Book tickets (User)</label>
                  <input type="radio" className="btn-check" name="role" id="role-owner" value="OWNER"
                         checked={form.role === "OWNER"} onChange={onChange} />
                  <label className="btn btn-outline-primary" htmlFor="role-owner">Host events (Owner)</label>
                </div>
              </div>
              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Creating account..." : "Sign up"}
              </button>
            </form>
            <p className="text-center mt-3 mb-0">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
