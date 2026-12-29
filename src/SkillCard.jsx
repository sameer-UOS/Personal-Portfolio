import { resolveSkillIcon } from "./techIcons";

function SkillCard({ name, iconUrl, usedIn = [] }) {
  const icon = resolveSkillIcon({ name, icon_url: iconUrl });

  return (
    <div className="skill-chip-card">
      <div className="skill-chip-main">
        <span className="skill-chip-icon">
          {icon ? (
            <img src={icon} alt="" loading="lazy" />
          ) : (
            <span aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
          )}
        </span>
        <span className="skill-chip-name">{name}</span>
      </div>

      {usedIn.length > 0 && (
        <p className="skill-used-in">
          Used in: {usedIn.join(", ")}
        </p>
      )}
    </div>
  );
}

export default SkillCard;
