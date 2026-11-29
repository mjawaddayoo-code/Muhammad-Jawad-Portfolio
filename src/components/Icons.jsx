// All icons on the website live here (clean SVG, no emoji). Colours follow the theme via currentColor.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
};

const make = (children) =>
  function Icon({ size = 22, className, ...rest }) {
    return <svg {...base} width={size} height={size} className={className} {...rest}>{children}</svg>;
  };

/* ---------- UI icons ---------- */
export const IconZap = make(<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />);
export const IconShield = make(<><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3z" /><path d="m9 12 2.2 2.2L15.5 10" /></>);
export const IconMail = make(<><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 7 8.5 6 8.5-6" /></>);
export const IconPin = make(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>);
export const IconSearch = make(<><circle cx="11" cy="11" r="7.5" /><path d="m21 21-4.3-4.3" /></>);
export const IconCheck = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const IconArrowUpRight = make(<><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>);
export const IconArrowDown = make(<><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></>);
export const IconArrowUp = make(<><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>);
export const IconSend = make(<><path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" /></>);
export const IconSun = make(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
export const IconMoon = make(<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z" />);
export const IconUser = make(<><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>);
export const IconStar = make(<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />);

/* ---------- Concept icons (skills / services / projects) ---------- */
export const IconAtom = make(<><circle cx="12" cy="12" r="1.6" fill="currentColor" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></>);
export const IconLayout = make(<><rect x="3" y="3.5" width="18" height="17" rx="3" /><path d="M3 9h18M9 9v11.5" /></>);
export const IconServer = make(<><rect x="3" y="3.5" width="18" height="7" rx="2.2" /><rect x="3" y="13.5" width="18" height="7" rx="2.2" /><path d="M7 7h.01M7 17h.01" /></>);
export const IconDatabase = make(<><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>);
export const IconCode = make(<><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /><path d="m14 4-4 16" /></>);
export const IconTerminal = make(<><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m7 10 3 2.5L7 15M12.5 15H17" /></>);
export const IconRocket = make(<><path d="M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2" /><path d="M9.5 14.5 7 12c.5-3.5 3-7 9-9 2-.6 4.4-.3 5 .3.6.6.9 3-.3 5-2 6-5.5 8.5-9 9l-2.2-2.8z" /><circle cx="15.5" cy="8.5" r="1.4" /></>);
export const IconGlobe = make(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9z" /></>);
export const IconCart = make(<><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2.5 3.5h3l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L21 8H6.2" /></>);
export const IconChat = make(<path d="M21 12a8 8 0 0 1-11.7 7.1L3 21l1.9-5.6A8 8 0 1 1 21 12z" />);
export const IconKey = make(<><circle cx="8" cy="15" r="4.5" /><path d="m11.3 11.7 9-9M16 7l3 3M14 9l2 2" /></>);
export const IconPlug = make(<><path d="M9 3v5M15 3v5" /><path d="M6 8h12v3a6 6 0 0 1-12 0V8z" /><path d="M12 17v4" /></>);
export const IconDevices = make(<><rect x="2.5" y="4" width="14" height="10" rx="2" /><path d="M6 18h7M9.5 14v4" /><rect x="18" y="8" width="3.5" height="9" rx="1.2" /></>);
export const IconWrench = make(<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8a2.8 2.8 0 0 1-4-4l8-8-1.3-1.7z M14.7 6.3 17 4l3 3-2.3 2.3" />);
export const IconCube = make(<><path d="m12 2.5 8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2L12 2.5z" /><path d="m3.5 7.2 8.5 4.8 8.5-4.8M12 12v9.5" /></>);
export const IconBolt = IconZap;

/* ---------- Social / brand icons ---------- */
export const IconLinkedin = make(<><path d="M16 8.5a5.5 5.5 0 0 1 5.5 5.5v6.5h-4V14a1.5 1.5 0 0 0-3 0v6.5h-4V9h4v1.3A5.5 5.5 0 0 1 16 8.5z" /><rect x="2.5" y="9" width="4" height="11.5" /><circle cx="4.5" cy="4.5" r="2" /></>);
export const IconInstagram = make(<><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>);
export const IconFacebook = make(<path d="M18 2.5h-3a5 5 0 0 0-5 5V10.5H7v4h3v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h3v-4z" />);
export const IconGithub = make(<><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5a13.4 13.4 0 0 0-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1.1-.9 1.7-.2.6-.2 1.2-.1 1.8v4" /><path d="M9 18c-4.5 2-5-2-7-2" /></>);
export const IconWhatsapp = make(<><path d="M3 21l1.6-4.9A9 9 0 1 1 8.1 19.5L3 21z" /><path d="M9.2 7.8c-.4.4-.7 1.1-.5 2 .4 1.7 1.6 3.2 3 4.2 1.3.9 2.7 1.3 3.7.9.6-.3 1-.8 1-1.3l-1.9-1c-.3-.1-.6 0-.8.2l-.6.7c-.9-.4-1.9-1.3-2.4-2.3l.6-.7c.2-.2.2-.5.1-.8L10.5 7.7c-.3-.1-.9-.1-1.3.1z" fill="currentColor" stroke="none" /></>);

/* ---------- Resolve an icon from a name or an old emoji (admin can type either) ---------- */
const BY_KEY = {
  zap: IconZap, bolt: IconZap, shield: IconShield, mail: IconMail, pin: IconPin, atom: IconAtom, react: IconAtom,
  layout: IconLayout, palette: IconLayout, ui: IconLayout, server: IconServer, database: IconDatabase, db: IconDatabase,
  code: IconCode, terminal: IconTerminal, rocket: IconRocket, globe: IconGlobe, web: IconGlobe, cart: IconCart,
  chat: IconChat, key: IconKey, plug: IconPlug, api: IconPlug, devices: IconDevices, wrench: IconWrench, cube: IconCube, star: IconStar
};

const BY_EMOJI = [
  ['⚛', 'atom'], ['🎨', 'layout'], ['⚙', 'server'], ['🗄', 'database'], ['🚀', 'rocket'], ['🛡', 'shield'], ['⚡', 'zap'],
  ['🛒', 'cart'], ['💬', 'chat'], ['🌐', 'globe'], ['🔐', 'key'], ['🔑', 'key'], ['💻', 'code'], ['📱', 'devices'], ['🔧', 'wrench'],
  ['🐍', 'terminal'], ['📦', 'cube'], ['⭐', 'star'], ['✉', 'mail'], ['📍', 'pin']
];

export function resolveIcon(value) {
  const v = String(value || '').trim();
  if (!v) return null;
  const k = v.toLowerCase();
  if (BY_KEY[k]) return BY_KEY[k];
  const hit = BY_EMOJI.find(([e]) => v.includes(e));
  return hit ? BY_KEY[hit[1]] : null;
}

// Renders the SVG icon for a name/emoji; falls back to showing the raw text (so a custom emoji still works).
export function DynamicIcon({ value, fallback: Fallback = IconZap, size = 24 }) {
  const Cmp = resolveIcon(value);
  if (Cmp) return <Cmp size={size} />;
  const raw = String(value || '').trim();
  return raw ? <span aria-hidden="true">{raw}</span> : <Fallback size={size} />;
}
