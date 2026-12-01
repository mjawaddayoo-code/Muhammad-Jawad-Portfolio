import { useEffect, useRef, useState } from 'react';

// Loading screen: the MJ mark draws itself, then the name and role appear (text lives in the frontend).
// It stays until the backend data has arrived (and the drawing finished), then slides up.
// If the server cannot be reached, a message + Retry button is shown instead of an empty website.
const MIN_MS = 2200;

export default function Preloader({ ready, failed, onRetry }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const start = useRef(Date.now());

  useEffect(() => {
    if (!ready) return undefined;
    const wait = Math.max(0, MIN_MS - (Date.now() - start.current));
    const t = setTimeout(() => { setLeaving(true); setTimeout(() => setGone(true), 900); }, wait);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    document.body.classList.toggle('loading-locked', !gone);
    return () => document.body.classList.remove('loading-locked');
  }, [gone]);

  if (gone) return null;
  const error = failed && !ready;
  return (
    <div className={`pre${leaving ? ' pre--leaving' : ''}`} aria-live="polite">
      <svg viewBox="0 0 120 80" className="pre-mark" aria-hidden="true">
        <defs>
          <linearGradient id="preGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="pre-stop-a" />
            <stop offset="1" className="pre-stop-b" />
          </linearGradient>
        </defs>
        <path className="pre-path" pathLength="1" d="M10 72V10l25 36 25-36v62" />
        <path className="pre-path pre-path--2" pathLength="1" d="M100 10v45q0 17-16 17-8 0-12-6" />
      </svg>
      <h1 className="pre-name">Muhammad Jawad</h1>
      <p className="pre-role">MERN Stack Developer 2025</p>
      {error ? (
        <div className="pre-error">
          <p>Unable to load data from the server. Please check your connection.</p>
          <button type="button" onClick={onRetry}>Retry</button>
        </div>
      ) : (
        <div className="pre-dots" aria-hidden="true"><span></span><span></span><span></span></div>
      )}
    </div>
  );
}
