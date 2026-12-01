import Logo from './Logo.jsx';
import { IconSun, IconMoon, IconArrowUpRight } from './Icons.jsx';
import { useT } from '../i18n.js';

export default function Header({ settings, showCertificates, theme, onToggleTheme, menuOpen, onToggleMenu, onCloseMenu }) {
  const t = useT();
  return (
    <>
      <header className="header">
            <nav className="nav">
              <div className="nav__inner">
                <a href="#hero" className="brand">
                  <Logo src={settings.logo} alt={settings.name} size={40} className="brand__logo-img" />
                  <span className="brand__text">
                    <span className="brand__name">{settings.name}</span>
                    <span className="brand__tagline">{settings.role}</span>
                  </span>
                </a>
                <div className="nav__center">
                  <ul className="nav__links">
                    <li><a href="#hero" className="nav__link active">{t('nav_home')}</a></li>
                    <li><a href="#about" className="nav__link">{t('nav_about')}</a></li>
                    <li><a href="#skills" className="nav__link">{t('nav_skills')}</a></li>
                    <li><a href="#services" className="nav__link">{t('nav_services')}</a></li>
                    <li><a href="#projects" className="nav__link">{t('nav_projects')}</a></li>
                    <li><a href="#journey" className="nav__link">{t('nav_journey')}</a></li>
                    {showCertificates && <li><a href="#certificates" className="nav__link">{t('nav_certificates')}</a></li>}
                    <li><a href="#contact" className="nav__link">{t('nav_contact')}</a></li>
                  </ul>
                </div>
                <div className="nav__actions">
                  <button className="theme-toggle" id="themeToggle" onClick={onToggleTheme} aria-label={t('nav_theme_aria')} title={t('nav_theme_title')}>
                    <span className="theme-icon" id="themeIcon">{theme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}</span>
                  </button>
                  <div className="nav__status" title={t('nav_status_title')}>
                    <span className="nav__status-dot"></span>
                    <span className="nav__status-label">{t('nav_available')}</span>
                  </div>
                  <a href="#contact" className="btn btn--primary btn--sm">
                    <span className="btn__text">{t('nav_cta')}</span>
                    <span className="btn__shine"></span>
                  </a>
                  <button className="menu-toggle" id="menuToggle" onClick={onToggleMenu} aria-label={t('nav_menu_aria')}>
                    <span></span><span></span>
                  </button>
                </div>
              </div>
            </nav>
          </header>
      <div className={`drawer${menuOpen ? ' open' : ''}`} id="drawer">
            <div className="drawer__inner">
              <ul className="drawer__links">
                <li><a href="#hero" className="drawer__link" onClick={onCloseMenu}>{t('drawer_home')}</a></li>
                <li><a href="#about" className="drawer__link" onClick={onCloseMenu}>{t('drawer_about')}</a></li>
                <li><a href="#skills" className="drawer__link" onClick={onCloseMenu}>{t('drawer_skills')}</a></li>
                <li><a href="#services" className="drawer__link" onClick={onCloseMenu}>{t('drawer_services')}</a></li>
                <li><a href="#projects" className="drawer__link" onClick={onCloseMenu}>{t('drawer_projects')}</a></li>
                <li><a href="#journey" className="drawer__link" onClick={onCloseMenu}>{t('drawer_journey')}</a></li>
                {showCertificates && <li><a href="#certificates" className="drawer__link" onClick={onCloseMenu}>{t('drawer_certificates')}</a></li>}
                <li><a href="#contact" className="drawer__link" onClick={onCloseMenu}>{t('drawer_contact')}</a></li>
              </ul>
              <div className="drawer__footer">
                {settings.linkedin && <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="drawer__btn">{t('drawer_linkedin')} <IconArrowUpRight size={16} /></a>}
                {settings.email && <a href={`mailto:${settings.email}`} className="drawer__email">{settings.email}</a>}
              </div>
            </div>
          </div>
    </>
  );
}
