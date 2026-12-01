import { useEffect } from 'react';
import { assetUrl } from '../api.js';

const setMeta = (selector, create, value) => {
  let el = document.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  return el;
};

// Browser tab title, tab icon (favicon) and description come from the backend settings too.
export default function useDocumentMeta(settings) {
  const { name, role, location, logo } = settings;

  useEffect(() => {
    if (name) document.title = role ? `${name} — ${role}` : name;
    if (name || role) {
      const desc = [name, role && `is a ${role}`, location && `from ${location}`].filter(Boolean).join(' ');
      setMeta('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }), '').setAttribute('content', desc);
    }
  }, [name, role, location]);

  useEffect(() => {
    if (!logo) return;
    const link = setMeta('link[rel~="icon"]', () => Object.assign(document.createElement('link'), { rel: 'icon' }), '');
    link.removeAttribute('type');
    link.href = assetUrl(logo);
  }, [logo]);
}
