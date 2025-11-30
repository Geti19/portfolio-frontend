import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProjectsPage from "./pages/ProjectsPage";
import "./App.css";

function App() {
  const [page, setPage] = useState("projects");
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <div className="app-shell">
        <header className="app-header">
          <div className="app-logo">
            <div className="app-logo-icon">P</div>
            <div className="app-logo-text">
              <span className="app-logo-title">Portfolio Studio</span>
              <span className="app-logo-subtitle">
                Manage your projects in one place
              </span>
            </div>
          </div>

          <div className="app-nav">
            <button
              className={
                "nav-link " + (page === "projects" ? "nav-link-active" : "")
              }
              onClick={() => setPage("projects")}
            >
              Projects
            </button>

            {user ? (
              <>
                <span className="nav-user">Hello, {user.name}</span>
                <button className="btn btn-secondary" onClick={logout}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  className={
                    "btn btn-secondary " +
                    (page === "login" ? "nav-link-active" : "")
                  }
                  onClick={() => setPage("login")}
                >
                  Sign In
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setPage("signup")}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </header>

        <main className="app-main">
          {page === "login" && <LoginPage onSuccess={() => setPage("projects")} />}
          {page === "signup" && <SignupPage onSuccess={() => setPage("login")} />}
          {page === "projects" && <ProjectsPage />}
        </main>
      </div>
    </div>
  );
}

export default App;
