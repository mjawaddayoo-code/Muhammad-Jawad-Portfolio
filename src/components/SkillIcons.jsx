import { assetUrl } from '../api.js';

// Skill logos are images stored in MongoDB: skill.icon = "/api/files/<id>" (several links separated by commas).
export function SkillIcons({ skill, size = 22 }) {
  const urls = String(skill.icon || '').split(',').map((u) => u.trim()).filter((u) => /^(\/api\/|https?:\/\/)/.test(u)).slice(0, 3);
  if (!urls.length) return null;
  return (
    <span className="tech-icons">
      {urls.map((u) => (
        <span className="tech-icon" key={u}>
          <img className="tech-img" src={assetUrl(u)} width={size} height={size} alt="" loading="lazy" />
        </span>
      ))}
    </span>
  );
}
