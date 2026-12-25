import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate("/");
    } catch {
      setError("Wrong username or password. Check both and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>Paisa Book</h1>
        <p className="muted">Log in to see where your money went this month.</p>
        {error && <div className="alert">{error}</div>}
        <label>Username</label>
        <input name="username" value={form.username} onChange={onChange} required autoFocus />
        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={onChange} required />
        <button className="btn primary" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
        <p className="muted center">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}