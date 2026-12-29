import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [previousProject, setPreviousProject] = useState(null);
  const [nextProject, setNextProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    async function loadProject() {
      setLoading(true);
      setError("");
      setImageFailed(false);

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const currentIndex = data.findIndex(
        (item) => String(item.id) === id
      );

      if (currentIndex === -1) {
        setProject(null);
        setPreviousProject(null);
        setNextProject(null);
        document.title = "Sameer Khan | Project Not Found";
      } else {
        setProject(data[currentIndex]);
        setPreviousProject(data[currentIndex - 1] || null);
        setNextProject(data[currentIndex + 1] || null);
        document.title = `Sameer Khan | ${data[currentIndex].title}`;
      }

      setLoading(false);
    }

    loadProject();
  }, [id]);

  if (loading) {
    return (
      <div className="project-detail-message">
        Loading project details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-detail-message">
        Could not load project: {error}
      </div>
    );
  }

  if (!project) {
    return (
      <div className="project-detail-page">
        <div className="project-not-found">
          <h2>Project Not Found</h2>
          <p>The project you're looking for doesn't exist.</p>
          <Link to="/projects" className="back-projects">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : (project.technologies || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const showImage = project.image_url && !imageFailed;

  return (
    <section className="project-detail-section">
      <div className="project-detail-page">

        <Link className="back-projects" to="/projects">
          ← Back to Projects
        </Link>

        <div className="project-detail-header">
          <span className="project-detail-label">
            PROJECT DETAILS
          </span>

          <h1 className="project-details-title">
            {project.title}
          </h1>

          <span className="project-detail-category">
            {project.category || "Frontend"}
          </span>

          {(project.project_url || project.github_url) && (
            <div className="project-detail-actions">
              {project.project_url && (
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-detail-live"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-detail-code"
                >
                  View Code on GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>

        {showImage && (
          <figure className="project-detail-preview">
            <img
              src={project.image_url}
              alt={`${project.title} application screenshot`}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </figure>
        )}

        <div className="project-detail-content">

          <div className="project-overview-card">
            <h2 className="project-overview-title">
              About This Project
            </h2>

            <p className="project-details-description">
              {project.description}
            </p>
          </div>

          <div className="project-technology-card">
            <h2>Technologies Used</h2>

            <div className="technology-list">
              {technologies.map((technology, index) => (
                <span className="technology-tag" key={index}>
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="project-navigation">
          {previousProject ? (
            <Link to={`/projects/${previousProject.id}`}>
              ← Previous Project
            </Link>
          ) : (
            <span />
          )}

          {nextProject && (
            <Link to={`/projects/${nextProject.id}`}>
              Next Project →
            </Link>
          )}
        </div>

      </div>
    </section>
  );
}

export default ProjectDetails;
