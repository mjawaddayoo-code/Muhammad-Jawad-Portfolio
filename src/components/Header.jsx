import Logo from './Logo.jsx';
import { IconSun, IconMoon, IconArrowUpRight } from './Icons.jsx';

export default function Header({ settings, showCertificates, theme, onToggleTheme, menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <>
      <header className="header">
            <nav className="nav">
              <div className="nav__inner">
                <a href="#hero" className="brand">
                  <Logo src={settings.logo} size={40} className="brand__logo-img" />
                  <span className="brand__text">
                    <span className="brand__name">{settings.name}</span>
                    <span className="brand__tagline">{settings.role}</span>
                  </span>
                </a>
                <div className="nav__center">
                  <ul className="nav__links">
                    <li><a href="#hero" className="nav__link active">Home</a></li>
                    <li><a href="#about" className="nav__link">About</a></li>
                    <li><a href="#skills" className="nav__link">Skills</a></li>
                    <li><a href="#services" className="nav__link">Services</a></li>
                    <li><a href="#projects" className="nav__link">Projects</a></li>
                    <li><a href="#journey" className="nav__link">Journey</a></li>
                    {showCertificates && <li><a href="#certificates" className="nav__link">Certificates</a></li>}
                    <li><a href="#contact" className="nav__link">Contact</a></li>
                  </ul>
                </div>
                <div className="nav__actions">
                  <button className="theme-toggle" id="themeToggle" onClick={onToggleTheme} aria-label="Toggle theme mode" title="Switch Light/Dark Mode">
                    <span className="theme-icon" id="themeIcon">{theme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}</span>
                  </button>
                  <div className="nav__status" title="Status: Available for projects">
                    <span className="nav__status-dot"></span>
                    <span className="nav__status-label">Available</span>
                  </div>
                  <a href="#contact" className="btn btn--primary btn--sm">
                    <span className="btn__text">Let's Talk</span>
                    <span className="btn__shine"></span>
                  </a>
                  <button className="menu-toggle" id="menuToggle" onClick={onToggleMenu} aria-label="Toggle navigation menu">
                    <span></span><span></span>
                  </button>
                </div>
              </div>
            </nav>
          </header>
      <div className={`drawer${menuOpen ? ' open' : ''}`} id="drawer">
            <div className="drawer__inner">
              <ul className="drawer__links">
                <li><a href="#hero" className="drawer__link" onClick={onCloseMenu}>Home</a></li>
                <li><a href="#about" className="drawer__link" onClick={onCloseMenu}>About Me</a></li>
                <li><a href="#skills" className="drawer__link" onClick={onCloseMenu}>Skills Matrix</a></li>
                <li><a href="#services" className="drawer__link" onClick={onCloseMenu}>Services</a></li>
                <li><a href="#projects" className="drawer__link" onClick={onCloseMenu}>Projects</a></li>
                <li><a href="#journey" className="drawer__link" onClick={onCloseMenu}>Journey &amp; Education</a></li>
                {showCertificates && <li><a href="#certificates" className="drawer__link" onClick={onCloseMenu}>Certificates</a></li>}
                <li><a href="#contact" className="drawer__link" onClick={onCloseMenu}>Get in Touch</a></li>
              </ul>
              <div className="drawer__footer">
                {settings.linkedin && <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="drawer__btn">LinkedIn Profile <IconArrowUpRight size={16} /></a>}
                <a href={`mailto:${settings.email}`} className="drawer__email">{settings.email}</a>
              </div>
            </div>
          </div>
    </>
  );
}
