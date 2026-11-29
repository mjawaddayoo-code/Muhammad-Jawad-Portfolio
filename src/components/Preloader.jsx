import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';

// Loading screen: stays until the backend data has arrived (min ~1s so the name can be read).
export default function Preloader({ ready, logo, name, role }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const start = useRef(Date.now());

  useEffect(() => {
    if (!ready) return undefined;
    const wait = Math.max(0, 1100 - (Date.now() - start.current));
    const t = setTimeout(() => { setLeaving(true); setTimeout(() => setGone(true), 450); }, wait);
    return () => clearTimeout(t);
  }, [ready]);

  if (gone) return null;
  return (
    <div className={`preloader${leaving ? ' preloader--leaving' : ''}`} aria-hidden="true">
      <div className="preloader__logo">
        <span className="preloader__ring"></span>
        <Logo src={logo} size={84} className="preloader__img" />
      </div>
      {name && <h1 className="preloader__name">{name}</h1>}
      {role && <p className="preloader__role">{role}</p>}
      <div className="preloader__bar"><span></span></div>
    </div>
  );
}
