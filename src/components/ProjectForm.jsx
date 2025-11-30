import { useState, useEffect } from "react";

function ProjectForm({ initialData, onSubmit, submitText = "Save" }) {
  const [form, setForm] = useState({ title: "", description: "", link: "" });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        link: initialData.link || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <label className="form-label">Description</label>
        <textarea
          className="form-textarea"
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <label className="form-label">Project link (optional)</label>
        <input
          className="form-input"
          name="link"
          value={form.link}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        {submitText}
      </button>
    </form>
  );
}

export default ProjectForm;
