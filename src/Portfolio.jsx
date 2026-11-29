import { useEffect, useState } from 'react';
import { api } from './api.js';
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
  // ---------- everything (skills, projects, texts, photo, logo) comes from the backend ----------
  const [data, setData] = useState(null);
  const [brand, setBrand] = useState(null);   // logo + name + role -> loading screen (arrives first)
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let alive = true;
    setFailed(false);
    const settingsReq = api.get('/settings').then((st) => { if (alive) setBrand(st.data); return st; });
    Promise.all([api.get('/projects'), api.get('/skills'), api.get('/services'), api.get('/journey'), api.get('/certificates'), settingsReq])
      .then(([p, s, sv, j, c, st]) => {
        if (alive) setData({ projects: p.data, skills: s.data, services: sv.data, journey: j.data, certificates: c.data, settings: st.data });
      })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [attempt]);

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

  const settings = data?.settings;

  return (
    <>
      <Preloader ready={!!data || failed} logo={brand?.logo} name={brand?.name} role={brand?.role} />
      {failed && !data && (
        <div className="load-error">
          <h2>Couldn't load the website</h2>
          <p>The server isn't responding right now. Please check your internet and try again.</p>
          <button className="btn btn--primary" onClick={() => setAttempt((n) => n + 1)}><span className="btn__text">Try again</span></button>
        </div>
      )}
      {data && <div id="app" className="app">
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
        <Skills skills={data.skills} settings={settings} />
        <Services services={data.services} />
        <Projects projects={data.projects} />
        <Journey journey={data.journey} />
        <Certificates certificates={data.certificates} />
        <Contact settings={settings} />
        <Footer settings={settings} />
      </div>}
    </>
  );
}
