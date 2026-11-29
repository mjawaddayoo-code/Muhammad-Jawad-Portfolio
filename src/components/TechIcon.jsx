import { useState } from 'react';
import { IconKey, IconPlug, IconDatabase, IconDevices, IconLayout, IconServer, IconWrench } from './Icons.jsx';

/* Official-looking brand logos for the skills section.
   React / HTML / CSS / JavaScript / Node are drawn inline (always work, even offline).
   The rest load from the Devicon CDN and fall back to a coloured letter badge if the CDN is unreachable. */

const Svg = ({ children, vb = '0 0 32 32', size }) => (
  <svg viewBox={vb} width={size} height={size} aria-hidden="true">{children}</svg>
);

const INLINE = {
  react: (size) => (
    <Svg vb="-11.5 -10.232 23 20.463" size={size}>
      <circle r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </Svg>
  ),
  html: (size) => (
    <Svg size={size}>
      <path fill="#e44d26" d="M4.6 2.5h22.8l-2 22.2L16 28.2l-9.4-3.5z" />
      <path fill="#f16529" d="M16 26.1l7.6-2.1 1.7-19.4H16z" />
      <text x="16" y="20.4" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="14" fill="#fff">5</text>
    </Svg>
  ),
  css: (size) => (
    <Svg size={size}>
      <path fill="#1572b6" d="M4.6 2.5h22.8l-2 22.2L16 28.2l-9.4-3.5z" />
      <path fill="#33a9dc" d="M16 26.1l7.6-2.1 1.7-19.4H16z" />
      <text x="16" y="20.4" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="14" fill="#fff">3</text>
    </Svg>
  ),
  js: (size) => (
    <Svg size={size}>
      <rect x="2.5" y="2.5" width="27" height="27" rx="4" fill="#f7df1e" />
      <text x="26.5" y="26" textAnchor="end" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="13" fill="#1a1a1a">JS</text>
    </Svg>
  ),
  node: (size) => (
    <Svg size={size}>
      <path fill="#539e43" d="M16 2 28 9v14l-12 7L4 23V9z" />
      <text x="16" y="20.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="11" fill="#fff">JS</text>
    </Svg>
  )
};

// slug on Devicon, variant, colour for the fallback badge, label for the fallback badge, invert on dark theme?
const CDN = {
  express: ['express', 'original', '#6b7280', 'ex', true],
  mongodb: ['mongodb', 'original', '#47a248', 'M'],
  mongoose: ['mongoose', 'original', '#880000', 'Mg'],
  git: ['git', 'original', '#f05032', 'G'],
  github: ['github', 'original', '#6e5494', 'GH', true],
  python: ['python', 'original', '#3776ab', 'Py'],
  tailwind: ['tailwindcss', 'original', '#06b6d4', 'Tw'],
  redux: ['redux', 'original', '#764abc', 'Rx'],
  vite: ['vitejs', 'original', '#8b5cf6', 'V'],
  postman: ['postman', 'original', '#ff6c37', 'Pm'],
  three: ['threejs', 'original', '#6b7280', '3D', true],
  sass: ['sass', 'original', '#cc6699', 'Sa'],
  wordpress: ['wordpress', 'plain', '#21759b', 'W'],
  figma: ['figma', 'original', '#f24e1e', 'F']
};

const CONCEPT = { jwt: IconKey, api: IconPlug, database: IconDatabase, devices: IconDevices, frontend: IconLayout, backend: IconServer, tools: IconWrench };

// order matters: icons appear in this order for skills that name several technologies
const RULES = [
  [/react/i, 'react'],
  [/javascript|es6/i, 'js'],
  [/html/i, 'html'],
  [/(^|[^s])css/i, 'css'],
  [/scss|sass/i, 'sass'],
  [/tailwind/i, 'tailwind'],
  [/three/i, 'three'],
  [/redux/i, 'redux'],
  [/vite/i, 'vite'],
  [/node/i, 'node'],
  [/express/i, 'express'],
  [/jwt/i, 'jwt'],
  [/mongoose/i, 'mongoose'],
  [/mongo/i, 'mongodb'],
  [/python/i, 'python'],
  [/\bgit\b/i, 'git'],
  [/github/i, 'github'],
  [/postman/i, 'postman'],
  [/wordpress/i, 'wordpress'],
  [/figma/i, 'figma'],
  [/\brest|\bapi/i, 'api'],
  [/aggregat|index|crud|database|nosql|sql/i, 'database'],
  [/responsive|mobile/i, 'devices']
];

export function techKeysFor(skill) {
  const text = `${skill.name || ''}`;
  const explicit = String(skill.icon || '').trim().toLowerCase();
  const keys = [];
  // admin can type a key like "react" / "mongodb" in the Icon field to force a logo
  if (INLINE[explicit] || CDN[explicit] || CONCEPT[explicit]) keys.push(explicit);
  const CONCEPT_KEYS = ['api', 'database', 'devices'];
  // brand logos first; generic concept icons (api / database / devices) only when no brand logo matched
  RULES.forEach(([re, key]) => { if (!CONCEPT_KEYS.includes(key) && re.test(text) && !keys.includes(key)) keys.push(key); });
  if (!keys.length) RULES.forEach(([re, key]) => { if (CONCEPT_KEYS.includes(key) && re.test(text) && !keys.includes(key)) keys.push(key); });
  if (!keys.length) keys.push(skill.category || 'frontend');
  return keys.slice(0, 3);
}

function CdnIcon({ k, size }) {
  const [slug, variant, color, label, invert] = CDN[k];
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className="tech-badge" style={{ background: color, width: size, height: size, fontSize: size * 0.4 }}>{label}</span>;
  }
  return (
    <img
      className={invert ? 'tech-img tech-img--invert' : 'tech-img'}
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-${variant}.svg`}
      width={size}
      height={size}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function TechIcon({ k, size = 22 }) {
  if (INLINE[k]) return <span className="tech-icon">{INLINE[k](size)}</span>;
  if (CDN[k]) return <span className="tech-icon"><CdnIcon k={k} size={size} /></span>;
  const Cmp = CONCEPT[k] || IconLayout;
  return <span className="tech-icon tech-icon--concept"><Cmp size={Math.round(size * 0.82)} /></span>;
}

export function SkillIcons({ skill, size = 22 }) {
  return (
    <span className="tech-icons">
      {techKeysFor(skill).map((k) => <TechIcon key={k} k={k} size={size} />)}
    </span>
  );
}
