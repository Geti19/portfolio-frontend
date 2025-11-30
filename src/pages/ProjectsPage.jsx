import { useEffect, useState } from "react";
import { API } from "../api";
import { useAuth } from "../context/AuthContext";
import ProjectForm from "../components/ProjectForm";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const { user, token } = useAuth();
  const [error, setError] = useState("");

  const fetchProjects = async () => {
    try {
      const res = await API.get("/api/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
      setError("Error loading projects");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (data) => {
    try {
      await API.post("/api/projects", data);
      await fetchProjects();
    } catch (err) {
      alert("Error creating project (maybe not logged in?)");
    }
  };

  const handleUpdate = async (data) => {
    if (!editingProject) return;
    try {
      await API.put(`/api/projects/${editingProject._id}`, data);
      setEditingProject(null);
      await fetchProjects();
    } catch (err) {
      alert("Error updating project");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await API.delete(`/api/projects/${id}`);
      await fetchProjects();
    } catch (err) {
      alert("Error deleting project");
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Projects</h2>
          <p className="card-subtitle">
            Keep track of your portfolio work and featured projects.
          </p>
        </div>
      </div>

      {error && <p className="auth-message">{error}</p>}

      {user && token && (
        <div style={{ marginBottom: 18 }}>
          <h3 style={{ fontSize: 15, marginBottom: 8 }}>
            {editingProject ? "Edit project" : "Add new project"}
          </h3>
          <ProjectForm
            initialData={editingProject}
            onSubmit={editingProject ? handleUpdate : handleCreate}
            submitText={editingProject ? "Update project" : "Create project"}
          />
          {editingProject && (
            <button
              className="btn btn-secondary"
              style={{ marginTop: 8 }}
              onClick={() => setEditingProject(null)}
            >
              Cancel edit
            </button>
          )}
        </div>
      )}

      <ul className="project-list">
        {projects.map((p) => (
          <li key={p._id} className="project-item">
            <div className="project-header">
              <span className="project-title">{p.title}</span>
              {p.link && (
                <a
                  href={p.link}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              )}
            </div>

            <p className="project-description">{p.description}</p>

            <p className="project-meta">
              Owner: {p.owner?.name} ({p.owner?.email})
            </p>

            {user && p.owner && user.email === p.owner.email && (
              <div className="project-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditingProject(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ background: "#fee2e2", color: "#b91c1c" }}
                  onClick={() => handleDelete(p._id)}
                >
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProjectsPage;
