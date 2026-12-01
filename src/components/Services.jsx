import { DynamicIcon, IconArrowUpRight } from './Icons.jsx';
import { useT } from '../i18n.js';

export default function Services({ services }) {
  const t = useT();
  return (
    <section id="services" className="section services-block">
      <div className="section__inner">
        <div className="block-head">
        <div className="block-head__side">
        <span className="block-head__label">{t('services_label')}</span>
        <div className="block-head__line"></div>
        </div>
        <h2 className="block-head__title">{t('services_title')} <em>{t('services_title_em')}</em></h2>
        </div>

        <div className="services__compact-grid">
          {services.map((s, i) => (
            <div className="service-compact-card" key={s._id}>
              <div className="sc-top">
                <span className="sc-icon"><DynamicIcon value={s.icon} size={26} /></span>
                <span className="sc-index">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="sc-title">{s.title}</h3>
              <p className="sc-desc">{s.description}</p>
              <div className="sc-tags">
                {(s.tags || []).map((t) => <span key={t}>{t}</span>)}
              </div>
              <a href="#contact" className="sc-link">{t('services_link')} <IconArrowUpRight size={15} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
