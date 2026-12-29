import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import ProjectCard from "./ProjectCard";
import SocialLinks from "./SocialLinks";
import { groupSkills } from "./skillGroups";
import { resolveSkillIcon } from "./techIcons";
import "./Home.css";
import "./Projects.css";
import "./Skills.css";

// Edit this object to update the "Currently Building" section.
const currentlyBuilding = {
  title: "Currently Building",
  text: "Right now I am building and improving real web applications — including Trace, a developer learning platform, and this portfolio with its Supabase-powered admin dashboard. I am deepening my React and JavaScript skills by shipping features, fixing real bugs, and learning how production apps are structured.",
  focus: [
    "React components, hooks and routing",
    "Working with APIs and databases (Supabase, Firebase)",
    "Authentication and admin dashboards",
    "Responsive, accessible interfaces",
  ],
};

function Home({ homeData }) {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    document.title = "Sameer Khan | Software Engineering Student";

    async function loadHomeData() {
      const [projectsResult, skillsResult] = await Promise.all([
        supabase
          .from("projects")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3),
        supabase
          .from("skills")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (projectsResult.error || skillsResult.error) {
        setLoadError(
          "Some content could not be loaded right now. Please visit the Projects and Skills pages."
        );
      }

      if (!projectsResult.error) {
        setProjects(projectsResult.data || []);
      }
      if (!skillsResult.error) {
        setSkills(skillsResult.data || []);
      }

      setLoading(false);
    }

    loadHomeData();
  }, []);

  const groupedSkills = groupSkills(skills);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="home-section">
        <div className="container">
          <div className="row align-items-center justify-content-center g-5">

            <div className="col-12 col-md-5 col-lg-4">
              <div className="home-image-wrapper">
                <div className="home-image-frame">
                  <img
                    src="/Profile.jpeg"
                    alt="Portrait of Sameer Khan"
                    className="home-profile-image"
                  />
                </div>
                <div className="home-image-decoration"></div>
              </div>
            </div>

            <div className="col-12 col-md-7 col-lg-7">
              <div className="home-content">

                <span className="home-label">
                  SOFTWARE ENGINEERING STUDENT
                </span>

                <h1 className="home-title">
                  Hi, I'm <span>Sameer Khan.</span>
                </h1>

                <h2 className="home-role">
                  {homeData.role}
                </h2>

                <p className="home-description">
                  {homeData.description}
                </p>

                <div className="home-actions">
                  {homeData.buttons.map((button) => (
                    <Link
                      className="home-button"
                      key={button.text}
                      to={button.link}
                    >
                      {button.text}
                      <span> →</span>
                    </Link>
                  ))}
                </div>

                <SocialLinks className="social-links home-social-links" />

                <div className="home-footer-text">
                  <span className="home-status-dot"></span>
                  Currently learning and building practical projects
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== Selected Projects ===== */}
      <section className="home-block" id="selected-projects">
        <div className="container">
          <div className="home-block-header">
            <div>
              <span className="home-block-label">MY WORK</span>
              <h2 className="home-block-title">Selected Projects</h2>
              <p className="home-block-text">
                A few of the applications I have built. Every project
                is presented the same way — open one to see what it
                does and the code behind it.
              </p>
            </div>
            <Link to="/projects" className="home-block-link">
              View All Projects →
            </Link>
          </div>

          {loading ? (
            <p className="home-block-message">Loading projects...</p>
          ) : projects.length > 0 ? (
            <div className="projects-grid home-projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={
                    Array.isArray(project.technologies)
                      ? project.technologies.join(", ")
                      : project.technologies || ""
                  }
                  category={project.category || "Frontend"}
                  liveDemo={project.project_url}
                  github={project.github_url}
                  image={project.image_url}
                />
              ))}
            </div>
          ) : (
            <p className="home-block-message">
              {loadError ||
                "Projects will appear here soon. Visit the Projects page to explore my work."}
            </p>
          )}
        </div>
      </section>

      {/* ===== Technical Skills ===== */}
      <section className="home-block" id="skills-overview">
        <div className="container">
          <div className="home-block-header">
            <div>
              <span className="home-block-label">WHAT I USE</span>
              <h2 className="home-block-title">Technical Skills</h2>
              <p className="home-block-text">
                Technologies I am learning and using to build
                practical software projects.
              </p>
            </div>
            <Link to="/skills" className="home-block-link">
              View All Skills →
            </Link>
          </div>

          {loading ? (
            <p className="home-block-message">Loading skills...</p>
          ) : groupedSkills.length > 0 ? (
            <div className="home-skills-groups">
              {groupedSkills.map((group) => (
                <div className="home-skills-group" key={group.key}>
                  <h3>{group.label}</h3>
                  <div className="skill-chip-list">
                    {group.skills.map((skill) => {
                      const icon = resolveSkillIcon(skill);
                      return (
                        <span className="skill-chip" key={skill.id}>
                          {icon && (
                            <img
                              src={icon}
                              alt=""
                              loading="lazy"
                              className="skill-chip-img"
                            />
                          )}
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="home-block-message">
              {loadError ||
                "Skills will appear here soon. Visit the Skills page to see my full toolkit."}
            </p>
          )}
        </div>
      </section>

      {/* ===== Education & Journey ===== */}
      <section className="home-block" id="journey">
        <div className="container">
          <div className="home-journey-card">
            <div>
              <span className="home-block-label">
                EDUCATION & DEVELOPMENT JOURNEY
              </span>
              <h2 className="home-block-title">
                BS Software Engineering
              </h2>
              <p className="home-block-text">
                University of Swat · 2025–2029 · Currently in my
                3rd semester, building a strong foundation in
                programming, problem-solving, and software
                development — and applying it in real projects
                outside the classroom.
              </p>
            </div>
            <Link to="/about" className="home-block-link">
              My Full Journey →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Currently Building ===== */}
      <section className="home-block" id="currently-building">
        <div className="container">
          <span className="home-block-label">RIGHT NOW</span>
          <h2 className="home-block-title">{currentlyBuilding.title}</h2>
          <p className="home-block-text home-currently-text">
            {currentlyBuilding.text}
          </p>
          <ul className="home-focus-list">
            {currentlyBuilding.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Contact Invitation ===== */}
      <section className="home-block home-contact-block" id="contact-invitation">
        <div className="container">
          <div className="home-contact-card">
            <h2 className="home-block-title">Let's Connect</h2>
            <p className="home-block-text">
              I am interested in opportunities, collaboration, and
              discussions about software development. If you have a
              project idea, feedback on my work, or just want to
              talk about building for the web, I would be happy to
              hear from you.
            </p>
            <div className="home-contact-actions">
              <Link to="/contact" className="home-button home-contact-button">
                Contact Me <span>→</span>
              </Link>
              <SocialLinks className="social-links" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
