import { pair } from '../utils.js';
import RichText from './RichText.jsx';
import { IconZap, IconShield, IconCheck } from './Icons.jsx';
import { useT } from '../i18n.js';

export default function About({ settings }) {
  const t = useT();
  return (
    <>
      <section id="about" className="section about">
            <div className="section__inner">
              <div className="block-head">
                <div className="block-head__side">
                  <span className="block-head__label">{t('about_label')}</span>
                  <div className="block-head__line"></div>
                </div>
                <h2 className="block-head__title">{t('about_title', { name: settings.name })} <em>{t('about_title_em')}</em></h2>
              </div>
              <div className="about__grid">
                <div className="about__copy">
        {(settings.about || []).map((para, i) => (
          <p key={i} className={i === 0 ? 'about__lead' : undefined}><RichText text={para} /></p>
        ))}
                  <div className="about__highlights-row">
                    {(settings.aboutHighlights || []).map((line, i) => {
                      const [title, text] = pair(line);
                      return (
                        <div className="about__highlight-item" key={i}>
                          <span className="hl-icon">{i % 2 === 0 ? <IconZap size={22} /> : <IconShield size={22} />}</span>
                          <div><strong>{title}</strong><p>{text}</p></div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="about__signature">
                    <div className="about__sign">{settings.name}</div>
                    <div className="about__sig-meta">
                      <span className="about__sig-title">{settings.role}</span>
                      <span className="about__sig-stamp"><IconCheck size={14} /> {t('about_verified')}</span>
                    </div>
                  </div>
                </div>
                <div className="about__card-panel">
                  <div className="about__stat-box">
                    <div className="stat-circle">
                      <span className="stat-circle-num">{settings.aboutStatValue}</span>
                    </div>
                    <div className="stat-circle-text">
                      <h4>{settings.aboutStatTitle}</h4>
                      <p>{settings.aboutStatText}</p>
                    </div>
                  </div>
                  <div className="about__info-list">
                    <div className="info-row">
                      <span className="info-lbl">{t('about_info_location')}</span>
                      <span className="info-val">{settings.location}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">{t('about_info_education')}</span>
                      <span className="info-val">{settings.education}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">{t('about_info_certifications')}</span>
                      <span className="info-val">{settings.certifications}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">{t('about_info_stack')}</span>
                      <span className="info-val">{settings.coreStack}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">{t('about_info_availability')}</span>
                      <span className="info-val live-green">● {settings.availability}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}
