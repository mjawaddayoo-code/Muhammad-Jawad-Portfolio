import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import Field from './Fields.jsx';

/* ---------------- Overview ---------------- */
export function Overview({ onToast }) {
  const [c, setC] = useState(null);
  useEffect(() => {
    Promise.all([
      api.get('/projects'), api.get('/skills'), api.get('/services'), api.get('/journey'), api.get('/messages'), api.get('/certificates')
    ]).then(([p, s, sv, j, m, ce]) => setC({
      projects: p.count, skills: s.count, services: sv.count, journey: j.count, certificates: ce.count,
      messages: m.count, unread: m.data.filter((x) => x.status === 'unread').length
    })).catch((e) => onToast(e.message, true));
  }, [onToast]);

  const cards = c ? [
    ['Projects', c.projects], ['Skills', c.skills], ['Services', c.services],
    ['Journey items', c.journey], ['Certificates', c.certificates], ['Messages', c.messages], ['Unread', c.unread]
  ] : [];
  return (
    <>
      <div className="adm-top"><div><h1>Dashboard</h1><p>Everything on your portfolio is managed from here.</p></div>
        <a className="adm-btn" href="/" target="_blank" rel="noreferrer">View website ↗</a></div>
      <div className="adm-stats">
        {cards.map(([k, v]) => <div className="adm-stat" key={k}><b>{v}</b><span>{k}</span></div>)}
      </div>
      <div className="adm-card" style={{ marginTop: 18 }}>
        <h3>What can I do here?</h3>
        <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, margin: 0 }}>
          Add, edit or delete <b>Projects</b>, <b>Skills</b>, <b>Services</b> and <b>Journey / Education</b>; read visitor
          <b> Messages</b>; change your <b>profile photo</b>, contact details, about text and more in <b>Site Settings</b>;
          and (super admin) create more <b>Admins</b>. Changes appear on the website instantly.
        </p>
      </div>
    </>
  );
}

/* ---------------- Messages ---------------- */
export function Messages({ onToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(() => api.get('/messages').then((r) => setItems(r.data)).catch((e) => onToast(e.message, true)).finally(() => setLoading(false)), [onToast]);
  useEffect(() => { load(); }, [load]);

  const setStatus = async (m, status) => { try { await api.put(`/messages/${m._id}`, { status }); load(); } catch (e) { onToast(e.message, true); } };
  const del = async (m) => { if (!window.confirm('Delete this message?')) return; try { await api.del(`/messages/${m._id}`); onToast('Message deleted'); load(); } catch (e) { onToast(e.message, true); } };

  return (
    <>
      <div className="adm-top"><div><h1>Messages</h1><p>Sent from the contact form on your website.</p></div></div>
      <div className="adm-list">
        {loading ? <div className="adm-card adm-empty">Loading…</div> : items.length === 0 ? <div className="adm-card adm-empty">No messages yet.</div> :
          items.map((m) => (
            <div key={m._id} className={`adm-msg ${m.status}`}>
              <div className="adm-msg__head">
                <div><b>{m.name}</b> · <a href={`mailto:${m.email}`} style={{ color: 'var(--accent)' }}>{m.email}</a></div>
                <div><span className={`adm-chip ${m.status === 'unread' ? 'adm-chip--warn' : m.status === 'replied' ? 'adm-chip--ok' : ''}`}>{m.status}</span>{' '}
                  <span className="adm-chip">{m.service}</span></div>
              </div>
              <small style={{ color: 'var(--muted)' }}>{new Date(m.createdAt).toLocaleString()}</small>
              <p>{m.message}</p>
              <div className="adm-actions" style={{ marginTop: 0 }}>
                {m.status !== 'read' && <button className="adm-btn adm-btn--sm" onClick={() => setStatus(m, 'read')}>Mark read</button>}
                {m.status !== 'replied' && <button className="adm-btn adm-btn--sm" onClick={() => setStatus(m, 'replied')}>Mark replied</button>}
                <a className="adm-btn adm-btn--sm" href={`mailto:${m.email}?subject=Re: your message`}>Reply by email</a>
                <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => del(m)}>Delete</button>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

/* ---------------- Site settings (profile photo, contact, about…) ---------------- */
const SETTINGS_FIELDS = [
  { name: 'profileImage', label: 'Profile photo (hero card)', type: 'image', hint: 'Upload a new photo — it replaces the one on the home page.' },
  { name: 'logo', label: 'Logo (navbar, footer, loading screen)', type: 'image', hint: 'Upload a new logo to replace the current one.' },
  { name: 'name', label: 'Full name', type: 'text' },
  { name: 'role', label: 'Role', type: 'text' },
  { name: 'location', label: 'Location', type: 'text' },
  { name: 'availability', label: 'Availability text', type: 'text' },
  { name: 'email', label: 'Email', type: 'text', hint: 'Used for the email icon on the website.' },
  { name: 'linkedin', label: 'LinkedIn URL', type: 'text' },
  { name: 'github', label: 'GitHub URL', type: 'text' },
  { name: 'instagram', label: 'Instagram URL', type: 'text', placeholder: 'https://instagram.com/your-name', hint: 'Leave empty to hide the Instagram icon on the website.' },
  { name: 'facebook', label: 'Facebook URL', type: 'text', placeholder: 'https://facebook.com/your-name', hint: 'Leave empty to hide the Facebook icon.' },
  { name: 'whatsapp', label: 'WhatsApp number or link', type: 'text', placeholder: '923001234567', hint: 'Number with country code (no + or spaces) or a full wa.me link. Leave empty to hide the icon.' },
  { name: 'heroLead', label: 'Hero intro paragraph', type: 'textarea', hint: 'Wrap words in **double asterisks** to make them bold.' },
  { name: 'about', label: 'About paragraphs (one per line)', type: 'textarea', rows: 8, hint: 'First line is the large lead paragraph. Use **bold** markup.' },
  { name: 'heroBadge', label: 'Hero top badge text', type: 'text' },
  { name: 'heroGreeting', label: 'Hero greeting', type: 'text' },
  { name: 'heroRole', label: 'Hero role line', type: 'text' },
  { name: 'heroStats', label: 'Hero stats (one per line: Value | Label)', type: 'textarea', rows: 3, hint: 'Example: 100% | Clean Code. A value made only of ★ shows as a star rating.' },
  { name: 'heroPills', label: 'Photo card skill pills (one per line)', type: 'textarea', rows: 5 },
  { name: 'heroBadges', label: 'Photo card badges (2 lines)', type: 'textarea', rows: 2 },
  { name: 'cardNote', label: 'Small card text (under the clock)', type: 'text' },
  { name: 'aboutHighlights', label: 'About highlights (one per line: Title | Text)', type: 'textarea', rows: 3 },
  { name: 'aboutStatValue', label: 'About circle value', type: 'text' },
  { name: 'aboutStatTitle', label: 'About circle title', type: 'text' },
  { name: 'aboutStatText', label: 'About circle text', type: 'textarea', rows: 2 },
  { name: 'education', label: 'Education', type: 'text' },
  { name: 'certifications', label: 'Certifications', type: 'text' },
  { name: 'coreStack', label: 'Core stack', type: 'text' },
  { name: 'marquee', label: 'Scrolling ticker text', type: 'textarea', rows: 2 }
];

export function SettingsPage({ onToast }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    api.get('/settings').then((r) => {
      const d = r.data;
      const f = { ...d };
      ['about', 'techCloud', 'heroStats', 'heroPills', 'heroBadges', 'aboutHighlights'].forEach((k) => { f[k] = (d[k] || []).join('\n'); });
      setForm(f);
    }).catch((e) => onToast(e.message, true));
  }, [onToast]);

  if (!form) return <div className="adm-card adm-empty">Loading…</div>;
  const save = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await api.put('/settings', form); onToast('Settings saved ✓'); } catch (err) { onToast(err.message, true); }
    setSaving(false);
  };
  return (
    <>
      <div className="adm-top"><div><h1>Site Settings</h1><p>Profile photo, contact details and main texts.</p></div></div>
      <form className="adm-card" onSubmit={save}>
        <div className="adm-form">
          {SETTINGS_FIELDS.map((f) => <Field key={f.name} f={f} value={form[f.name]} onToast={onToast} onChange={(v) => setForm((s) => ({ ...s, [f.name]: v }))} />)}
        </div>
        <div className="adm-actions"><button className="adm-btn adm-btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save settings'}</button></div>
      </form>
    </>
  );
}

/* ---------------- Website texts (menu, buttons, headings) ---------------- */
const TEXT_GROUPS = { nav: 'Navbar', drawer: 'Mobile menu', hero: 'Hero', about: 'About', skills: 'Skills', services: 'Services', projects: 'Projects', journey: 'Journey', certs: 'Certificates', contact: 'Contact', form: 'Contact form', footer: 'Footer' };
const LONG_TEXTS = ['contact_lead', 'contact_heading', 'form_message_placeholder', 'projects_search_placeholder'];
const nice = (key) => { const w = key.split('_').slice(1).join(' ') || key; return w.charAt(0).toUpperCase() + w.slice(1); };

export function TextsPage({ onToast }) {
  const [ui, setUi] = useState(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { api.get('/settings').then((r) => setUi(r.data.ui || {})).catch((e) => onToast(e.message, true)); }, [onToast]);

  if (!ui) return <div className="adm-card adm-empty">Loading…</div>;
  const groups = {};
  Object.keys(ui).forEach((k) => { const g = k.split('_')[0]; (groups[g] = groups[g] || []).push(k); });

  const save = async (e) => {
    e.preventDefault(); setSaving(true);
    try { const r = await api.put('/settings', { ui }); onToast(r.message || 'Texts saved ✓'); } catch (err) { onToast(err.message, true); }
    setSaving(false);
  };
  return (
    <>
      <div className="adm-top"><div><h1>Website Texts</h1><p>Every menu name, button, heading and label of the website. {'{name}'}, {'{role}'} and {'{title}'} are filled in automatically.</p></div></div>
      <form onSubmit={save}>
        {Object.entries(groups).map(([g, keys]) => (
          <div className="adm-card" key={g} style={{ marginBottom: 18 }}>
            <h3>{TEXT_GROUPS[g] || g}</h3>
            <div className="adm-form">
              {keys.map((k) => <Field key={k} f={{ name: k, label: nice(k), type: LONG_TEXTS.includes(k) ? 'textarea' : 'text', rows: 2 }} value={ui[k]} onChange={(v) => setUi((s) => ({ ...s, [k]: v }))} />)}
            </div>
          </div>
        ))}
        <div className="adm-actions"><button className="adm-btn adm-btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save texts'}</button></div>
      </form>
    </>
  );
}

/* ---------------- Admins (super admin only) ---------------- */
export function Admins({ me, onToast }) {
  const [list, setList] = useState([]);
  const empty = { name: '', username: '', email: '', password: '', role: 'admin' };
  const [form, setForm] = useState(empty);
  const load = useCallback(() => api.get('/admins').then((r) => setList(r.data)).catch((e) => onToast(e.message, true)), [onToast]);
  useEffect(() => { load(); }, [load]);

  const add = async (e) => {
    e.preventDefault();
    try { const r = await api.post('/admins', form); onToast(r.message); setForm(empty); load(); } catch (err) { onToast(err.message, true); }
  };
  const del = async (a) => {
    if (!window.confirm(`Remove admin "${a.username}"?`)) return;
    try { await api.del(`/admins/${a._id}`); onToast('Admin removed'); load(); } catch (err) { onToast(err.message, true); }
  };
  const F = (name, label, type = 'text', extra = {}) => ({ name, label, type, ...extra });
  const fields = [F('name', 'Name'), F('username', 'Username', 'text', { required: true }), F('email', 'Email', 'text', { required: true }),
    F('password', 'Password (min 6)', 'text', { required: true }), F('role', 'Role', 'select', { options: [{ value: 'admin', label: 'Admin' }, { value: 'superadmin', label: 'Super admin' }] })];

  return (
    <>
      <div className="adm-top"><div><h1>Admins</h1><p>Create more admins who can manage the website.</p></div></div>
      <form className="adm-card" onSubmit={add}>
        <h3>Add admin</h3>
        <div className="adm-form">{fields.map((f) => <Field key={f.name} f={f} value={form[f.name]} onChange={(v) => setForm((s) => ({ ...s, [f.name]: v }))} />)}</div>
        <div className="adm-actions"><button className="adm-btn adm-btn--primary">Create admin</button></div>
      </form>
      <div className="adm-card">
        <div className="adm-list">
          {list.map((a) => (
            <div className="adm-item" key={a._id}>
              <div className="adm-item__icon">👤</div>
              <div className="adm-item__body"><div className="adm-item__title">{a.name} <span className="adm-chip">{a.role}</span></div><div className="adm-item__meta">{a.username} · {a.email}</div></div>
              {String(a._id) !== String(me.id || me._id) && <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => del(a)}>Remove</button>}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- Change password ---------------- */
export function Password({ onToast }) {
  const [f, setF] = useState({ currentPassword: '', newPassword: '' });
  const save = async (e) => {
    e.preventDefault();
    if (f.newPassword.length < 6) return onToast('New password must be at least 6 characters.', true);
    try { await api.put('/auth/password', f); onToast('Password updated ✓'); setF({ currentPassword: '', newPassword: '' }); } catch (err) { onToast(err.message, true); }
  };
  return (
    <>
      <div className="adm-top"><div><h1>Change Password</h1></div></div>
      <form className="adm-card" onSubmit={save} style={{ maxWidth: 480 }}>
        <div className="adm-form" style={{ gridTemplateColumns: '1fr' }}>
          <div className="adm-field"><label>Current password</label><input type="password" required value={f.currentPassword} onChange={(e) => setF({ ...f, currentPassword: e.target.value })} /></div>
          <div className="adm-field"><label>New password</label><input type="password" required value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} /></div>
        </div>
        <div className="adm-actions"><button className="adm-btn adm-btn--primary">Update password</button></div>
      </form>
    </>
  );
}
