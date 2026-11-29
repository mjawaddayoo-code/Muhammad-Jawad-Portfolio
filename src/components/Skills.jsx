import { IconLayout, IconServer, IconDatabase, IconWrench } from './Icons.jsx';
import { SkillIcons } from './TechIcon.jsx';

const CATEGORIES = [
  { key: 'frontend', Icon: IconLayout, title: 'Frontend Engineering', subtitle: 'React • UI/UX • 3D' },
  { key: 'backend', Icon: IconServer, title: 'Backend Architecture', subtitle: 'Node • Express • APIs' },
  { key: 'database', Icon: IconDatabase, title: 'Database Systems', subtitle: 'MongoDB • Mongoose • NoSQL' },
  { key: 'tools', Icon: IconWrench, title: 'Languages & Tooling', subtitle: 'Python • Git • Postman' }
];

export default function Skills({ skills, settings }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="section__inner">
        <div className="block-head">
        <div className="block-head__side">
        <span className="block-head__label">TECHNICAL PROFICIENCY // 02</span>
        <div className="block-head__line"></div>
        </div>
        <h2 className="block-head__title">Technical Skills &amp; <em>Arsenal Matrix</em></h2>
        </div>

        <div className="skills-grid">
          {CATEGORIES.map((cat) => {
            const items = skills.filter((s) => s.category === cat.key);
            if (!items.length) return null;
            return (
              <div className="skill-card" key={cat.key}>
                <div className="skill-card__header">
                  <span className="skill-card__icon"><cat.Icon size={26} /></span>
                  <div>
                    <h3 className="skill-card__title">{cat.title}</h3>
                    <span className="skill-card__subtitle">{cat.subtitle}</span>
                  </div>
                </div>
                <div className="skill-bars">
                  {items.map((s) => (
                    <div className="bar" key={s._id}>
                      <div className="bar__top">
                        <span className="bar__name"><SkillIcons skill={s} size={22} /><span>{s.name}</span></span>
                        <span>{s.percentage}%</span>
                      </div>
                      <div className="bar__track"><div className="bar__fill" style={{ width: `${s.percentage}%` }}><span className="bar__shine"></span></div></div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
