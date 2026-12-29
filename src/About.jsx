import { useState, useEffect } from "react";
import LearningCard from "./LearningCard";
import "./About.css";
import "./Education.css";

function GraduationIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 4 2.5 8.5 12 13l9.5-4.5L12 4Z" />
      <path d="M6.5 10.8V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5.2" />
      <path d="M21.5 8.5V15" />
    </svg>
  );
}

function About() {
  useEffect(() => {
    document.title = "Sameer Khan | About";
  }, []);

  const learningJourney = [
    {
      id: 1,
      topic: "HTML",
      status: "Completed",
      description:
        "Learned how to structure webpages using semantic HTML, forms, links, lists and other basic elements.",
    },
    {
      id: 2,
      topic: "CSS",
      status: "Completed",
      description:
        "Practicing layouts, the box model, responsive design, selectors and modern styling.",
    },
    {
      id: 3,
      topic: "JavaScript",
      status: "Learning",
      description:
        "Practicing JavaScript fundamentals, DOM concepts, events, arrays, objects and problem solving.",
    },
    {
      id: 4,
      topic: "React",
      status: "Currently Learning",
      description:
        "Learning components, JSX, props, state, forms, React Router, APIs and React hooks through projects.",
    },
    {
      id: 5,
      topic: "Databases & Backend Services",
      status: "Currently Learning",
      description:
        "Using Supabase and Firebase for databases, authentication and admin dashboards in real projects, including this portfolio.",
    },
  ];

  const [showJourney, setShowJourney] = useState(false);

  const visibleJourney = showJourney
    ? learningJourney
    : learningJourney.slice(0, 2);

  return (
    <section className="about-section">
      <div className="container">

        {/* About Introduction */}
        <div className="about-header">
          <span className="about-label">GET TO KNOW ME</span>

          <h1 className="about-title">
            About <span>Me</span>
          </h1>

          <p className="about-intro">
            I'm Sameer Khan, a Software Engineering student at the
            University of Swat. I started with HTML and CSS, moved
            into JavaScript and React, and now I build complete web
            applications — interfaces, APIs, databases,
            authentication and admin panels — learning by shipping
            real projects instead of only following tutorials.
          </p>
        </div>

        {/* Education */}
        <div className="about-education">
          <div className="learning-heading">
            <div>
              <span className="about-label">MY ACADEMIC BACKGROUND</span>
              <h2>Education</h2>
            </div>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationIcon />
            </div>

            <div className="education-details">
              <span className="education-status">
                <span className="education-status-dot"></span>
                Currently Studying
              </span>

              <h2>BS Software Engineering</h2>

              <h3>University of Swat</h3>

              <div className="education-duration">
                <span>2025 – 2029</span>
                <span className="education-divider">|</span>
                <span>3rd Semester</span>
              </div>

              <p className="education-text">
                Currently in my 3rd semester, building a strong
                foundation in programming, problem-solving, and
                software development.
              </p>
            </div>
          </div>
        </div>

        {/* Learning Journey */}
        <div className="learning-section">
          <div className="learning-heading">
            <div>
              <span className="about-label">MY PROGRESS</span>
              <h2>My Development Journey</h2>
            </div>

            <span className="journey-count">
              {learningJourney.length} Technologies
            </span>
          </div>

          <div className="row g-4">
            {visibleJourney.map((journey) => (
              <div className="col-12 col-md-6" key={journey.id}>
                <LearningCard
                  topic={journey.topic}
                  status={journey.status}
                  description={journey.description}
                />
              </div>
            ))}
          </div>

          <button
            className="about-more-button"
            onClick={() => setShowJourney((prev) => !prev)}
          >
            {showJourney ? "Show Less ↑" : "Show All Technologies ↓"}
          </button>
        </div>

        {/* Technical Interests & Current Focus */}
        <div className="currently-learning custom-card">
          <div className="currently-learning-content">
            <span className="about-label">WHAT I'M FOCUSING ON</span>

            <h2>Technical Interests & Current Focus</h2>

            <p>
              I'm interested in how complete web products are built —
              not just the interface, but the data, authentication
              and tooling behind it. Right now I'm focusing on
              JavaScript and React while building practical projects
              to strengthen my development skills.
            </p>

            <ul>
              <li>JavaScript fundamentals</li>
              <li>React components and hooks</li>
              <li>Working with APIs</li>
              <li>Databases and authentication with Supabase and Firebase</li>
              <li>Building responsive interfaces</li>
            </ul>

            <p className="about-goal">
              My goal is to grow into a professional software
              engineer who builds useful, well-crafted products —
              and to keep proving it with real, working projects.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
