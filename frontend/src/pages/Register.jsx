import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.username, form.email, form.password);
      navigate("/");
    } catch (err) {
      const data = err.response?.data;
      const first = data && Object.values(data)[0];
      setError(Array.isArray(first) ? first[0] : "Could not create the account. Try another username.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>Create account</h1>
        <p className="muted">It takes a few seconds. Your data stays private to you.</p>
        {error && <div className="alert">{error}</div>}
        <label>Username</label>
        <input name="username" value={form.username} onChange={onChange} required autoFocus />
        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={onChange} />
        <label>Password (6+ characters)</label>
        <input name="password" type="password" minLength={6} value={form.password} onChange={onChange} required />
        <button className="btn primary" disabled={loading}>
          {loading ? "Creating…" : "Create account"}
        </button>
        <p className="muted center">
          Already registered? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}