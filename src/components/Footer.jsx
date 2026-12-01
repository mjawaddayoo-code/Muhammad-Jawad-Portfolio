import Logo from './Logo.jsx';
import Socials from './Socials.jsx';
import { IconArrowUp, IconPin } from './Icons.jsx';
import { useT } from '../i18n.js';

export default function Footer({ settings }) {
  const t = useT();
  return (
    <>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <Logo src={settings.logo} alt={settings.name} size={38} className="footer__logo" />
            <span>{t('footer_credit')} <strong>{settings.name}</strong></span>
          </div>
          <Socials settings={settings} className="footer__socials" size={18} />
          <div className="footer__location">
            <span className="footer__loc"><IconPin size={16} /> {settings.location}</span>
          </div>
          <div className="footer__back">
            <a href="#hero" className="back-top" title={t('footer_back')}>
              <span>{t('footer_back')}</span> <IconArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
