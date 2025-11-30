import { useState } from "react";
import { API } from "../api";
import { useAuth } from "../context/AuthContext";

function LoginPage({ onSuccess }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await API.post("/api/auth/login", form);
      login(res.data.user, res.data.token);
      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error logging in");
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2 className="card-title">Sign in</h2>
        <p className="card-subtitle">
          Access your dashboard and manage projects.
        </p>
      </div>

      {message && <p className="auth-message">{message}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Sign in
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
