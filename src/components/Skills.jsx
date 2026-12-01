import { IconLayout, IconServer, IconDatabase, IconWrench } from './Icons.jsx';
import { SkillIcons } from './SkillIcons.jsx';
import { useT } from '../i18n.js';

// only the grouping key + its icon live here; the titles come from the backend (skills_cat_<key>_title / _subtitle)
const CATEGORIES = [
  { key: 'frontend', Icon: IconLayout },
  { key: 'backend', Icon: IconServer },
  { key: 'database', Icon: IconDatabase },
  { key: 'tools', Icon: IconWrench }
];

export default function Skills({ skills }) {
  const t = useT();
  return (
    <section id="skills" className="section skills-section">
      <div className="section__inner">
        <div className="block-head">
        <div className="block-head__side">
        <span className="block-head__label">{t('skills_label')}</span>
        <div className="block-head__line"></div>
        </div>
        <h2 className="block-head__title">{t('skills_title')} <em>{t('skills_title_em')}</em></h2>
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
                    <h3 className="skill-card__title">{t(`skills_cat_${cat.key}_title`)}</h3>
                    <span className="skill-card__subtitle">{t(`skills_cat_${cat.key}_subtitle`)}</span>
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
