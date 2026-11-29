// Visitor tracking: finds out where a visitor came from (Instagram, TikTok…) and tells the server.
// No cookies, no IP address. The visitor id is a random id kept in the visitor's own browser.
import { api } from './api.js';

const ID_KEY = 'mj-visitor-id';

export function getVisitorId() {
  try {
    let id = localStorage.getItem(ID_KEY);
    if (!id) {
      id = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`).replace(/[^a-zA-Z0-9-]/g, '');
      localStorage.setItem(ID_KEY, id);
    }
    return id;
  } catch {
    return `anon-${Math.random().toString(16).slice(2)}${Date.now()}`;
  }
}

const REFERRERS = [
  [/instagram\./, 'instagram'], [/tiktok\./, 'tiktok'], [/(facebook|fb)\.com|l\.facebook|m\.me/, 'facebook'],
  [/linkedin\.|lnkd\.in/, 'linkedin'], [/(^|\.)t\.co$|twitter\.|x\.com/, 'twitter'], [/youtube\.|youtu\.be/, 'youtube'],
  [/whatsapp\./, 'whatsapp'], [/google\./, 'google'], [/github\./, 'github'], [/snapchat\./, 'snapchat'], [/pinterest\./, 'pinterest']
];

export function detectSource() {
  const params = new URLSearchParams(window.location.search);
  // 1) the link you put in your bio:  https://your-site.com/?src=instagram
  const explicit = params.get('src') || params.get('utm_source') || params.get('ref');
  if (explicit) return explicit.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30) || 'direct';

  // 2) in-app browsers announce themselves
  const ua = navigator.userAgent || '';
  if (/Instagram/i.test(ua)) return 'instagram';
  if (/TikTok|musical_ly|BytedanceWebview|Bytedance/i.test(ua)) return 'tiktok';
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'facebook';
  if (/LinkedInApp/i.test(ua)) return 'linkedin';
  if (/Snapchat/i.test(ua)) return 'snapchat';

  // 3) the website they came from
  try {
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host === window.location.hostname) return 'direct';
      const hit = REFERRERS.find(([re]) => re.test(host));
      return hit ? hit[1] : host.replace(/^www\./, '').slice(0, 30);
    }
  } catch { /* ignore */ }
  return 'direct';
}

// counts one visit per browser session (page reloads are not counted again)
export function trackVisit() {
  try {
    if (sessionStorage.getItem('mj-tracked')) return;
    sessionStorage.setItem('mj-tracked', '1');
  } catch { /* storage blocked: just track */ }
  let referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* ignore */ }
  api.post('/visits/track', { visitorId: getVisitorId(), source: detectSource(), referrer }).catch(() => {});
}

export const sendLead = (lead) => api.post('/visits/lead', { visitorId: getVisitorId(), ...lead });
