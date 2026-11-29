import Logo from './Logo.jsx';
import Socials from './Socials.jsx';
import { IconArrowUp, IconPin } from './Icons.jsx';

export default function Footer({ settings }) {
  return (
    <>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <Logo src={settings.logo} size={38} className="footer__logo" />
            <span>Designed &amp; Engineered by <strong>{settings.name}</strong></span>
          </div>
          <Socials settings={settings} className="footer__socials" size={18} />
          <div className="footer__location">
            <span className="footer__loc"><IconPin size={16} /> {settings.location}</span>
          </div>
          <div className="footer__back">
            <a href="#hero" className="back-top" title="Back to top">
              <span>Back to top</span> <IconArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
