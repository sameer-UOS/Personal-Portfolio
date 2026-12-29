import { useState } from "react";
import { Link } from "react-router-dom";

function ProjectCard(props) {
  const {
    id,
    title,
    description,
    technologies,
    category,
    liveDemo,
    github,
    image,
  } = props;

  const [imageFailed, setImageFailed] = useState(false);

  const technologyList = Array.isArray(technologies)
    ? technologies
    : (technologies || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const showImage = image && !imageFailed;

  return (
    <article className="project-card">
      <div className="project-card-media">
        {showImage ? (
          <img
            src={image}
            alt={`${title} project screenshot`}
            className="project-card-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="project-card-placeholder"
            role="img"
            aria-label={`${title} project preview`}
          >
            <span>{title ? title.charAt(0).toUpperCase() : "P"}</span>
          </div>
        )}
      </div>

      <div className="project-card-header">
        <span className="project-category">{category}</span>
        <span className="project-card-number">
          Project
        </span>
      </div>

      <div className="project-card-content">
        <h3 className="project-title">{title}</h3>

        <p className="project-description">
          {description}
        </p>

        <div className="project-technologies">
          {technologyList.map((technology, index) => (
            <span className="technology-tag" key={index}>
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="project-actions">
        {liveDemo && (
          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="project-live"
          >
            Live Demo ↗
          </a>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-code"
          >
            View Code ↗
          </a>
        )}

        <Link
          className="project-details"
          to={`/projects/${id}`}
        >
          Details →
        </Link>
      </div>
    </article>
  );
}

export default ProjectCard;
