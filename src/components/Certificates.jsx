import { useEffect, useState } from 'react';
import { assetUrl } from '../api.js';
import { IconArrowUpRight, IconShield } from './Icons.jsx';
import { useT } from '../i18n.js';

// Certificates are added from Admin -> Certificates (picture, title, issuer, date). Click one to open it.
export default function Certificates({ certificates }) {
  const t = useT();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  if (!certificates || !certificates.length) return null;

  return (
    <section id="certificates" className="section certs">
      <div className="section__inner">
        <div className="block-head">
          <div className="block-head__side">
            <span className="block-head__label">{t('certs_label')}</span>
            <div className="block-head__line"></div>
          </div>
          <h2 className="block-head__title">{t('certs_title')} <em>{t('certs_title_em')}</em></h2>
        </div>

        <div className="certs__grid">
          {certificates.map((c) => (
            <button type="button" className="cert" key={c._id} onClick={() => setOpen(c)}>
              <div className="cert__thumb" style={c.image ? { backgroundImage: `url(${assetUrl(c.image)})` } : undefined}>
                {!c.image && <span className="cert__icon"><IconShield size={40} /></span>}
              </div>
              <div className="cert__body">
                <h3 className="cert__title">{c.title}</h3>
                <p className="cert__issuer">{c.issuer}</p>
                <div className="cert__foot">
                  <span className="cert__date">{c.date}</span>
                  <span className="cert__view">{t('certs_view')} <IconArrowUpRight size={14} /></span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="cert-modal" role="dialog" aria-modal="true" aria-label={open.title}>
          <div className="cert-modal__backdrop" onClick={() => setOpen(null)}></div>
          <div className="cert-modal__card">
            <button type="button" className="cert-modal__close" onClick={() => setOpen(null)} aria-label={t('certs_close')}>&times;</button>
            {open.image && <img className="cert-modal__img" src={assetUrl(open.image)} alt={open.title} />}
            <h3>{open.title}</h3>
            <p className="cert-modal__meta">{open.issuer}{open.date ? ` • ${open.date}` : ''}</p>
            {open.description && <p className="cert-modal__text">{open.description}</p>}
            {open.credentialUrl && (
              <a className="btn btn--primary" href={open.credentialUrl} target="_blank" rel="noopener noreferrer">
                <span className="btn__text">{t('certs_verify')}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
