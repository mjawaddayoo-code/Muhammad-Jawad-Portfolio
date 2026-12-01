import { useCallback, useEffect, useState } from 'react';
import Visitors from './Visitors.jsx';
import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { api, assetUrl, getToken, setToken } from '../api.js';
import Manager from './Manager.jsx';
import { Overview, Messages, SettingsPage, TextsPage, Admins, Password } from './Pages.jsx';

const GRADIENTS = ['grad-blue', 'grad-purple', 'grad-cyan', 'grad-emerald'];

const PROJECT_FIELDS = [
  { name: 'title', label: 'Title', type: 'text', required: true, wide: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'category', label: 'Category', type: 'select', default: 'mern', options: [{ value: 'mern', label: 'MERN Stack' }, { value: 'frontend', label: 'Frontend • 3D' }, { value: 'backend', label: 'Backend APIs' }, { value: 'fullstack', label: 'Full-Stack' }] },
  { name: 'label', label: 'Card label', type: 'text', placeholder: 'e.g. REAL-TIME MERN' },
  { name: 'techTags', label: 'Tech tags (comma separated)', type: 'text', placeholder: 'React.js, Node.js, MongoDB' },
  { name: 'year', label: 'Year', type: 'text', default: '2026' },
  { name: 'symbol', label: 'Card icon', type: 'text', default: 'rocket', hint: 'Icon name: rocket, cart, chat, globe, atom, server, database, code, shield, key, zap.' },
  { name: 'gradientClass', label: 'Card colour', type: 'select', default: 'grad-blue', options: GRADIENTS },
  { name: 'codeSnippet', label: 'Code snippet on card', type: 'text', wide: true },
  { name: 'liveUrl', label: 'Live demo URL', type: 'text', default: '#', hint: '“#” shows the demo pop-up, a full URL opens the real site.' },
  { name: 'githubUrl', label: 'GitHub URL', type: 'text', default: '', hint: 'Leave empty to use the GitHub link from Site Settings.' },
  { name: 'image', label: 'Cover image (optional)', type: 'image', hint: 'If set, it replaces the emoji symbol on the card.' },
  { name: 'featured', label: 'Show on home page', type: 'checkbox', default: true }
];

const SKILL_FIELDS = [
  { name: 'name', label: 'Skill name', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', default: 'frontend', options: [{ value: 'frontend', label: 'Frontend Engineering' }, { value: 'backend', label: 'Backend Architecture' }, { value: 'database', label: 'Database Systems' }, { value: 'tools', label: 'Languages & Tooling' }] },
  { name: 'percentage', label: 'Proficiency %', type: 'number', min: 0, max: 100, default: 85, required: true },
  { name: 'icon', label: 'Skill logo(s)', type: 'image', multiple: true, default: '', hint: 'Logos are saved in the database. Upload one (or more) logo images; they show next to the skill name.' }
];

const SERVICE_FIELDS = [
  { name: 'title', label: 'Title', type: 'text', required: true, wide: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'icon', label: 'Icon', type: 'text', default: 'zap', hint: 'Icon name: atom, layout, server, database, code, rocket, shield, globe, zap, key.' },
  { name: 'tags', label: 'Tags (comma separated)', type: 'text' },
  { name: 'order', label: 'Order (1 = first)', type: 'number', default: 0 }
];

const JOURNEY_FIELDS = [
  { name: 'organization', label: 'Institute / Organization', type: 'text', required: true, wide: true },
  { name: 'period', label: 'Period', type: 'text', required: true, placeholder: '2025 — 2026' },
  { name: 'kicker', label: 'Small heading', type: 'text', placeholder: 'FULL-STACK CERTIFICATION' },
  { name: 'degree', label: 'Course / Degree', type: 'text' },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'pills', label: 'Pills (comma separated)', type: 'text' },
  { name: 'order', label: 'Order (1 = first)', type: 'number', default: 0 },
  { name: 'current', label: 'Current / ongoing', type: 'checkbox' }
];

const CERTIFICATE_FIELDS = [
  { name: 'title', label: 'Certificate title', type: 'text', required: true, wide: true },
  { name: 'issuer', label: 'Issued by', type: 'text', required: true, placeholder: 'Issuing organization' },
  { name: 'date', label: 'Date', type: 'text', placeholder: 'March 2026' },
  { name: 'image', label: 'Certificate picture', type: 'image', hint: 'Upload the certificate image. Visitors click the card to see it full size.' },
  { name: 'description', label: 'Description (optional)', type: 'textarea' },
  { name: 'credentialUrl', label: 'Verify link (optional)', type: 'text', placeholder: 'https://...' },
  { name: 'order', label: 'Order (1 = first)', type: 'number', default: 0 }
];

function Login({ onLogin }) {
  const [f, setF] = useState({ username: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { const r = await api.post('/auth/login', f); setToken(r.token); onLogin(r.admin); }
    catch (ex) { setErr(ex.message); }
    setBusy(false);
  };
  return (
    <div className="adm-login">
      <form className="adm-login__card" onSubmit={submit}>
        <div className="adm-login__logo">★</div>
        <h1>Admin Login</h1>
        <p>Sign in to manage your portfolio.</p>
        <div className="adm-form" style={{ gridTemplateColumns: '1fr' }}>
          <div className="adm-field"><label>Username or email</label><input type="text" autoFocus required value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} /></div>
          <div className="adm-field"><label>Password</label><input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        </div>
        {err && <p style={{ color: '#f87171', margin: '14px 0 0' }}>{err}</p>}
        <div className="adm-actions"><button className="adm-btn adm-btn--primary" style={{ width: '100%', justifyContent: 'center' }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></div>
      </form>
    </div>
  );
}

export default function Admin() {
  const nav = useNavigate();
  const [me, setMe] = useState(null);
  const [checking, setChecking] = useState(!!getToken());
  const [toast, setToast] = useState(null);
  const [brand, setBrand] = useState({});   // logo + name from the backend settings
  useEffect(() => { api.get('/settings').then((r) => setBrand(r.data || {})).catch(() => {}); }, []);

  const notify = useCallback((text, error = false) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 3200);
  }, []);

  // the admin screen must scroll and follow the saved theme
  useEffect(() => {
    document.body.classList.remove('loading-locked');
    document.documentElement.setAttribute('data-tone', localStorage.getItem('mj-theme') || 'dark');
  }, []);

  useEffect(() => {
    if (!getToken()) return;
    api.get('/auth/profile').then((r) => setMe(r.admin)).catch(() => setToken(null)).finally(() => setChecking(false));
  }, []);

  const logout = () => { setToken(null); setMe(null); nav('/admin'); };

  if (checking) return <div className="adm"><div className="adm-login">Loading…</div></div>;
  if (!me) return <div className="adm"><Login onLogin={setMe} /></div>;

  const link = (to, icon, label) => <NavLink to={to} end={to === '/admin'} className={({ isActive }) => `adm-nav${isActive ? ' active' : ''}`}><span>{icon}</span>{label}</NavLink>;
  const mgr = (props) => <Manager onToast={notify} {...props} />;

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-brand"><div className="adm-brand__logo">{brand.logo ? <img src={assetUrl(brand.logo)} alt="" /> : (brand.name || '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</div><div><strong>Admin Panel</strong><span>PORTFOLIO CMS</span></div></div>
        {link('/admin', '📊', 'Dashboard')}
        {link('/admin/projects', '🚀', 'Projects')}
        {link('/admin/skills', '🎯', 'Skills')}
        {link('/admin/services', '🛠️', 'Services')}
        {link('/admin/journey', '🎓', 'Journey')}
        {link('/admin/certificates', '📜', 'Certificates')}
        {link('/admin/visitors', '🔗', 'Visitors')}
        {link('/admin/messages', '✉️', 'Messages')}
        {link('/admin/settings', '⚙️', 'Site Settings')}
        {link('/admin/texts', '📝', 'Website Texts')}
        {me.role === 'superadmin' && link('/admin/admins', '👥', 'Admins')}
        {link('/admin/password', '🔑', 'Password')}
        <div className="adm-side__foot">
          <div className="adm-user"><b>{me.name || me.username}</b>{me.role}</div>
          <button className="adm-btn adm-btn--sm" onClick={logout}>Log out</button>
        </div>
      </aside>

      <main className="adm-main">
        <Routes>
          <Route index element={<Overview onToast={notify} />} />
          <Route path="projects" element={mgr({ title: 'Projects', subtitle: 'Tick “Show on home page” for the projects you want on the main page; the rest appear after “View All Projects”.', endpoint: '/projects', fields: PROJECT_FIELDS,
            describe: (p) => ({ icon: p.symbol, image: p.image, title: p.title, meta: (p.techTags || []).join(' • '), chip: p.category }) })} />
          <Route path="skills" element={mgr({ title: 'Skills', subtitle: 'Skill bars in the Technical Skills section.', endpoint: '/skills', fields: SKILL_FIELDS,
            describe: (s) => ({ image: String(s.icon || '').split(',')[0], title: s.name, meta: `${s.percentage}%`, chip: s.category }) })} />
          <Route path="services" element={mgr({ title: 'Services', subtitle: 'Cards in the Services section.', endpoint: '/services', fields: SERVICE_FIELDS,
            describe: (s) => ({ icon: s.icon, title: s.title, meta: (s.tags || []).join(' • ') }) })} />
          <Route path="journey" element={mgr({ title: 'Journey & Education', subtitle: 'Timeline cards.', endpoint: '/journey', fields: JOURNEY_FIELDS,
            describe: (j) => ({ icon: '🎓', title: j.organization, meta: `${j.period} · ${j.degree || ''}`, chip: j.current ? 'current' : '' }) })} />
          <Route path="certificates" element={mgr({ title: 'Certificates', subtitle: 'Shown in the Certificates section; visitors can open each one.', endpoint: '/certificates', fields: CERTIFICATE_FIELDS,
            describe: (c) => ({ icon: '📜', image: c.image, title: c.title, meta: `${c.issuer}${c.date ? ' · ' + c.date : ''}` }) })} />
          <Route path="visitors" element={<Visitors onToast={notify} />} />
          <Route path="messages" element={<Messages onToast={notify} />} />
          <Route path="settings" element={<SettingsPage onToast={notify} />} />
          <Route path="texts" element={<TextsPage onToast={notify} />} />
          <Route path="admins" element={me.role === 'superadmin' ? <Admins me={me} onToast={notify} /> : <Navigate to="/admin" replace />} />
          <Route path="password" element={<Password onToast={notify} />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>

      {toast && <div className={`adm-toast${toast.error ? ' err' : ''}`}>{toast.text}</div>}
    </div>
  );
}
