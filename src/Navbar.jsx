import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GitHubIcon } from "./SocialLinks";
import { siteConfig } from "./siteConfig";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Projects", to: "/projects" },
    { name: "Skills", to: "/skills" },
    { name: "Contact", to: "/contact" },
  ];

  const isActive = (to) =>
    to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(to);

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        <Link
          to="/"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          Sameer<span>.</span>
        </Link>

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.name}>
                <Link
                  to={link.to}
                  className={`nav-link ${
                    isActive(link.to) ? "active" : ""
                  }`}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="nav-item">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-github-link"
                aria-label="Sameer Khan on GitHub"
                onClick={() => setMenuOpen(false)}
              >
                <GitHubIcon size={19} />
                <span className="nav-github-label">GitHub</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
