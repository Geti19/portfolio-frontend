import { useState } from "react";
import { API } from "../api";

function SignupPage({ onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    try {
      await API.post("/api/auth/signup", form);
      setMessage("Account created. You can now sign in.");
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error signing up");
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2 className="card-title">Create account</h2>
        <p className="card-subtitle">
          Register to manage your portfolio projects.
        </p>
      </div>

      {message && (
        <p
          className={
            "auth-message " + (success ? "auth-message-success" : "")
          }
        >
          {message}
        </p>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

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
          <span className="form-helper">
            Use at least 8 characters for a stronger password.
          </span>
        </div>

        <button type="submit" className="btn btn-primary">
          Create account
        </button>
      </form>
    </section>
  );
}

export default SignupPage;
