import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../api.js';
import { pair } from '../utils.js';
import RichText from './RichText.jsx';
import Socials from './Socials.jsx';
import { IconZap, IconShield, IconCheck, IconPin, IconArrowDown } from './Icons.jsx';
import { useT } from '../i18n.js';

const pillClass = (t) => ['react', 'node', 'mongo', 'express', 'python'].find((k) => t.toLowerCase().includes(k)) || '';

export default function Hero({ settings }) {
  const t = useT();
  const zone = t('hero_clock_zone') || 'UTC';
  const label = t('hero_clock_label');
  const nameParts = (settings.name || '').trim().split(/\s+/).filter(Boolean);
  const lastName = nameParts.length > 1 ? nameParts.pop() : '';
  const firstName = nameParts.join(' ');
  const stackRef = useRef(null);
  const cardRef = useRef(null);
  const [clock, setClock] = useState('');

  // live Sukkur clock (PKT)
  useEffect(() => {
    const tick = () => {
      const fmt = (timeZone) => new Intl.DateTimeFormat([], { timeZone, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
      let time;
      try { time = fmt(zone); } catch { time = fmt(undefined); }   // a wrong time-zone name must never break the page
      setClock(`${label} ${time}`.trim());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [zone, label]);

  // 3D tilt on the hero card
  useEffect(() => {
    const stack = stackRef.current, card = cardRef.current;
    if (!stack || !card) return;
    const move = (e) => {
      const r = stack.getBoundingClientRect();
      const cx = r.width / 2, cy = r.height / 2;
      const rotX = (((e.clientY - r.top) - cy) / cy) * -12;
      const rotY = (((e.clientX - r.left) - cx) / cx) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    const leave = () => { card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'; };
    stack.addEventListener('mousemove', move);
    stack.addEventListener('mouseleave', leave);
    return () => { stack.removeEventListener('mousemove', move); stack.removeEventListener('mouseleave', leave); };
  }, []);

  return (
    <>
      <section id="hero" className="hero">
            <div className="hero__inner">
              <div className="hero__copy">
                <div className="hero__badge">
                  <span className="hero__badge-dot"></span>
                  <span className="hero__badge-text">{settings.heroBadge}</span>
                </div>
                <div className="hero__hello">
                  <span className="hero__hello-text">{settings.heroGreeting}</span>
                  <span className="hero__hello-line"></span>
                </div>
                <h1 className="hero__name">
                  <span className="hero__name-line">{firstName}</span>
                  <span className="hero__name-line hero__name-line--accent">
                    <em>{lastName}</em>{' '}
                    <span className="hero__name-spark">✦</span>
                  </span>
                </h1>
                <div className="hero__role">
                  <span className="hero__role-icon"><IconZap size={18} /></span>
                  <span className="hero__role-label">{settings.heroRole}</span>
                  <span className="hero__role-rule"></span>
                </div>
                <p className="hero__lead"><RichText text={settings.heroLead} /></p>
                <div className="hero__cta">
                  <a href="#contact" className="btn btn--primary btn--lg">
                    <span className="btn__text">{t('hero_cta_primary')}</span>
                    <span className="btn__shine"></span>
                  </a>
                  <a href="#projects" className="btn btn--outline btn--lg">
                    <span className="btn__text">{t('hero_cta_secondary')}</span>
                  </a>
                </div>
                <Socials settings={settings} className="hero__socials" size={19} />
                <div className="hero__stats">
                  {(settings.heroStats || []).map((line, i) => {
                    const [value, label] = pair(line);
                    return /^[★☆]+$/.test(value) ? (
                      <div className="hero__stat hero__stat--rating" key={i}>
                        <div className="hero__stars">{value}</div>
                        <span className="hero__stat-lbl">{label}</span>
                      </div>
                    ) : (
                      <div className="hero__stat" key={i}>
                        <span className="hero__stat-num">{value}</span>
                        <span className="hero__stat-lbl">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="hero__visual">
                <div className="stack" id="heroStack" ref={stackRef}>
                  <div className="stack__card stack__card--1" ref={cardRef}>
                    <div className="stack__photo-wrap">
                      {settings.profileImage && <img src={assetUrl(settings.profileImage)} alt={`${settings.name} - ${settings.role}`} className="stack__img" />}
                      <div className="stack__photo-overlay"></div>
                      <div className="stack__chip">&lt;{(settings.role || '').toLowerCase().replace(/\W+/g, '_').replace(/^_|_$/g, '')} /&gt;</div>
                    </div>
                    <div className="stack__meta">
                      <div className="stack__name-row">
                        <div>
                          <h3 className="stack__name">{settings.name}</h3>
                          <p className="stack__role">{settings.role}</p>
                        </div>
                        <div className="stack__verified" title={t('hero_verified_title', { role: settings.role })}><IconCheck size={16} /></div>
                      </div>
                      <div className="stack__pills">
                        {(settings.heroPills || []).map((t, i) => <span key={i} className={`s-pill ${pillClass(t)}`}>{t}</span>)}
                      </div>
                    </div>
                    <div className="stack__badge stack__badge--top">
                      <span><IconZap size={14} /> {(settings.heroBadges || [])[0]}</span>
                    </div>
                    <div className="stack__badge stack__badge--bot">
                      <span><IconShield size={14} /> {(settings.heroBadges || [])[1]}</span>
                    </div>
                  </div>
                  <div className="stack__card stack__card--2">
                    <div className="card-mini-head"><IconPin size={15} /> {settings.location}</div>
                    <div className="card-mini-clock" id="heroClock">{clock}</div>
                    <p className="card-mini-sub">{settings.cardNote}</p>
                  </div>
                  <div className="stack__card stack__card--3"></div>
                </div>
              </div>
            </div>
            <a href="#about" className="hero__scroll" aria-label={t('hero_scroll_label')}>
              <span className="hero__scroll-mouse">
                <span className="hero__scroll-wheel"></span>
              </span>
              <span className="hero__scroll-arrow"><IconArrowDown size={16} /></span>
            </a>
          </section>
    </>
  );
}
