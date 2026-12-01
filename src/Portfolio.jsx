import { useEffect, useState } from 'react';
import useSiteData from './hooks/useSiteData.js';
import useDocumentMeta from './hooks/useDocumentMeta.js';
import { playSfx } from './sfx.js';
import { trackVisit } from './tracker.js';
import Preloader from './components/Preloader.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import Certificates from './components/Certificates.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function Portfolio() {
  // ---------- ALL content comes from the backend; the loading screen stays until it has arrived ----------
  const { data, ready, failed, retry } = useSiteData();
  const settings = data.settings;
  useDocumentMeta(settings);

  // ---------- light / dark theme ----------
  const [theme, setTheme] = useState(() => localStorage.getItem('mj-theme') || 'dark');
  useEffect(() => { document.documentElement.setAttribute('data-tone', theme); }, [theme]);
  const toggleTheme = () => {
    playSfx('click');
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('mj-theme', next);
  };

  // ---------- visitor tracking (where did they come from?) ----------
  useEffect(() => { trackVisit(); }, []);

  // ---------- mobile drawer ----------
  const [menuOpen, setMenuOpen] = useState(false);

  // ---------- active nav link on scroll ----------
  useEffect(() => {
    const onScroll = () => {
      const pos = window.pageYOffset + 240;
      document.querySelectorAll('section[id]').forEach((sec) => {
        const link = document.querySelector(`.nav__link[href*="${sec.id}"]`);
        if (link && pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
          document.querySelectorAll('.nav__link').forEach((n) => n.classList.remove('active'));
          link.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Preloader ready={ready} failed={failed} onRetry={retry} />
      <div id="app" className="app">
        <div className="bg-blobs" aria-hidden="true">
          <div className="blob blob--a"></div>
          <div className="blob blob--b"></div>
          <div className="blob blob--c"></div>
          <div className="bg-grid"></div>
        </div>

        <Header
          settings={settings}
          showCertificates={data.certificates.length > 0}
          theme={theme}
          onToggleTheme={toggleTheme}
          menuOpen={menuOpen}
          onToggleMenu={() => { playSfx('click'); setMenuOpen((o) => !o); }}
          onCloseMenu={() => setMenuOpen(false)}
        />
        <Hero settings={settings} />
        <Marquee settings={settings} />
        <About settings={settings} />
        <Skills skills={data.skills} />
        <Services services={data.services} />
        <Projects projects={data.projects} />
        <Journey journey={data.journey} />
        <Certificates certificates={data.certificates} />
        <Contact settings={settings} />
        <Footer settings={settings} />
      </div>
    </>
  );
}
