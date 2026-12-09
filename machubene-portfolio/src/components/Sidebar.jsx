
import React from "react";
import {
  Code2,
  Wrench,
  Rocket,
  GraduationCap,
  Award,
  Mail,
  Github,
  Linkedin
} from "lucide-react";

const navigation = [
  { id: "about", label: "About Me", icon: Code2 },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: Rocket },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "contact", label: "Contact", icon: Mail }
];

export default function Sidebar({
  activePage,
  setActivePage,
  open,
  setOpen
}) {
  function navigate(id) {
    setActivePage(id);
    setOpen(false);
  }

  return (
    <>
      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {open && (
        <button
          className="sidebar-backdrop"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>

        {/* PROFILE */}
        <div className="profile-card">

          <div className="avatar">
            <img src="/profile-photo.jpeg" alt="Machubene Lehlogonolo Samuel" />
          </div>

          <h2>Machubene Lehlogonolo Samuel</h2>

          <p>Graduate Software Developer</p>

          <div className="profile-divider"></div>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="github-pill"
          >
            <Github size={17} />
            <span>GitHub</span>
          </a>

        </div>

        {/* NAVIGATION */}
        <h2 className="sidebar-heading">CATEGORIES</h2>

        <nav className="navigation">

          {navigation.map(({ id, label, icon: Icon }) => (

            <button
              key={id}
              className={`nav-link ${
                activePage === id ? "active" : ""
              }`}
              onClick={() => navigate(id)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>

          ))}

        </nav>

        {/* SOCIAL LINKS */}
        <div className="connect">

          <p>CONNECT WITH ME</p>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} />
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
            GitHub
          </a>

        </div>

        <p className="sidebar-footer">
          © {new Date().getFullYear()} Machubene
        </p>

      </aside>
    </>
  );
}
