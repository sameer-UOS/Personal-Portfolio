import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import { siteConfig } from "./siteConfig";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-top">
          <div className="footer-brand-section">
            <Link to="/" className="footer-brand">
              Sameer Khan<span>.</span>
            </Link>

            <p className="footer-text">
              Software Engineering Student
              <br />
              Learning by Building.
            </p>

            <SocialLinks className="social-links footer-social-icons" />
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <nav className="footer-links" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/skills">Skills</Link>
              <Link to="/github-projects">Open Source</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>

          <div className="footer-social-section">
            <h3>Connect With Me</h3>

            <div className="footer-socials">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              {siteConfig.email && (
                <a href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Sameer Khan. All rights reserved.
            <span className="footer-built-with">
              {" "}Built with React, Supabase and Vercel.
            </span>
          </p>

          <Link to="/" className="footer-back-top">
            Back to Home ↑
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
