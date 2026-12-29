import { useState, useEffect } from "react";
import SkillCard from "./SkillCard";
import { supabase } from "./supabaseClient";
import { groupSkills } from "./skillGroups";
import "./Skills.css";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Sameer Khan | Skills";

    async function loadSkills() {
      const [skillsResult, projectsResult] = await Promise.all([
        supabase
          .from("skills")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("projects").select("title, technologies"),
      ]);

      if (skillsResult.error) {
        setError(skillsResult.error.message);
      } else {
        setSkills(skillsResult.data || []);
      }

      if (!projectsResult.error) {
        setProjects(projectsResult.data || []);
      }

      setLoading(false);
    }

    loadSkills();
  }, []);

  // Match each skill to the projects that actually use it,
  // based on the technologies stored with each project.
  function projectsUsing(skillName) {
    const target = skillName.trim().toLowerCase();
    return projects
      .filter((project) => {
        const technologies = Array.isArray(project.technologies)
          ? project.technologies
          : (project.technologies || "").split(",");
        return technologies.some(
          (technology) =>
            technology.trim().toLowerCase() === target
        );
      })
      .map((project) => project.title);
  }

  if (loading) {
    return (
      <section className="skills-section">
        <div className="container text-center">
          <p className="skills-message">Loading skills...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="skills-section">
        <div className="container text-center">
          <p className="skills-error">
            Could not load skills: {error}
          </p>
        </div>
      </section>
    );
  }

  const groupedSkills = groupSkills(skills);

  return (
    <section className="skills-section">
      <div className="container">

        <div className="skills-header text-center">
          <span className="skills-subtitle">
            MY TECHNICAL EXPERTISE
          </span>

          <h1>
            My <span>Skills</span>
          </h1>

          <p className="skills-description">
            Technologies and tools I am learning and using to build
            practical software projects — grouped by area, and
            linked to the projects where I actually use them.
          </p>
        </div>

        {groupedSkills.length === 0 ? (
          <p className="skills-message text-center">
            No skills added yet.
          </p>
        ) : (
          groupedSkills.map((group) => (
            <div className="skills-group" key={group.key}>
              <h2 className="skills-group-title">{group.label}</h2>
              <div className="skill-chip-grid">
                {group.skills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    name={skill.name}
                    iconUrl={skill.icon_url}
                    usedIn={projectsUsing(skill.name)}
                  />
                ))}
              </div>
            </div>
          ))
        )}

      </div>
    </section>
  );
}

export default Skills;
