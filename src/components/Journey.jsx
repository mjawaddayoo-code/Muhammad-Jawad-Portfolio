import { useT } from '../i18n.js';

export default function Journey({ journey }) {
  const t = useT();
  return (
    <section id="journey" className="section journey">
      <div className="section__inner">
        <div className="block-head">
        <div className="block-head__side">
        <span className="block-head__label">{t('journey_label')}</span>
        <div className="block-head__line"></div>
        </div>
        <h2 className="block-head__title">{t('journey_title')} <em>{t('journey_title_em')}</em></h2>
        </div>

        <div className="tl">
          {journey.map((j) => (
            <div className="tl__card" key={j._id}>
              <div className="tl__time-wrap">
                <span className={`tl__badge${j.current ? ' current' : ''}`}>{j.period}</span>
              </div>
              <div className="tl__body">
                {j.kicker && <span className="tl__kicker">{j.kicker}</span>}
                <h3 className="tl__org">{j.organization}</h3>
                {j.degree && <p className="tl__degree">{j.degree}</p>}
                {j.description && <p className="tl__text">{j.description}</p>}
                {j.pills && j.pills.length > 0 && (
                  <div className="tl__pills">
                    {j.pills.map((p) => <span key={p}>{p}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
