import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';

const SOURCES = ['instagram', 'tiktok', 'facebook', 'linkedin', 'whatsapp', 'youtube', 'twitter', 'snapchat'];
const TPL_KEY = 'mj-lead-template';
// {owner} and {role} are filled from Site Settings (backend); {name} is the visitor
const DEFAULT_TPL = 'Assalam o Alaikum {name}! Main {owner} hoon, {role}. Aap ne mera portfolio dekha tha — kya aap ko website ya web app banwani hai? Batayein, main madad kar sakta hoon.';

const waLink = (number, text) => `https://wa.me/${String(number).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export default function Visitors({ onToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [src, setSrc] = useState('all');
  const [onlyLeads, setOnlyLeads] = useState(false);
  const [tpl, setTpl] = useState(() => localStorage.getItem(TPL_KEY) || DEFAULT_TPL);
  const [owner, setOwner] = useState({ name: '', role: '' });
  useEffect(() => { api.get('/settings').then((r) => setOwner({ name: r.data.name || '', role: r.data.role || '' })).catch(() => {}); }, []);

  const load = useCallback(() => api.get('/visits').then((r) => setItems(r.data)).catch((e) => onToast(e.message, true)).finally(() => setLoading(false)), [onToast]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { localStorage.setItem(TPL_KEY, tpl); }, [tpl]);

  const stats = useMemo(() => {
    const bySource = {};
    items.forEach((v) => { bySource[v.source] = (bySource[v.source] || 0) + 1; });
    const leads = items.filter((v) => v.name).length;
    return { bySource, leads, total: items.length, visits: items.reduce((a, v) => a + (v.visitCount || 1), 0) };
  }, [items]);

  const shown = items.filter((v) => (src === 'all' || v.source === src) && (!onlyLeads || v.name));
  const origin = window.location.origin;
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); onToast('Link copied'); } catch { onToast('Copy failed — select and copy it manually', true); } };
  const message = (v) => tpl.replace(/\{name\}/g, v.name || '').replace(/\{owner\}/g, owner.name).replace(/\{role\}/g, owner.role);

  const toggle = async (v) => { try { await api.put(`/visits/${v._id}`, { contacted: !v.contacted }); load(); } catch (e) { onToast(e.message, true); } };
  const del = async (v) => { if (!window.confirm('Delete this visitor?')) return; try { await api.del(`/visits/${v._id}`); onToast('Deleted'); load(); } catch (e) { onToast(e.message, true); } };

  const sortedSources = Object.entries(stats.bySource).sort((a, b) => b[1] - a[1]);

  return (
    <>
      <div className="adm-top"><div><h1>Visitors</h1><p>See which social media account each visitor came from, and contact the ones who left their details.</p></div></div>

      <div className="adm-stats">
        <div className="adm-stat"><b>{stats.total}</b><span>Unique visitors</span></div>
        <div className="adm-stat"><b>{stats.visits}</b><span>Total visits</span></div>
        <div className="adm-stat"><b>{stats.leads}</b><span>Left their details</span></div>
        <div className="adm-stat"><b>{sortedSources[0]?.[0] || '—'}</b><span>Top source</span></div>
      </div>

      <div className="adm-card">
        <h3>1. Your tracking links</h3>
        <p className="adm-vis__help">Put each link in the bio / link section of that account. When someone opens it, they are counted under that source. (Instagram and TikTok do not pass the visitor’s name or email, so these links are how you know where they came from.)</p>
        <div className="adm-vis__links">
          {SOURCES.map((s) => (
            <div className="adm-vis__link" key={s}>
              <span className="adm-chip">{s}</span>
              <code>{origin}/?src={s}</code>
              <button className="adm-btn adm-btn--sm" onClick={() => copy(`${origin}/?src=${s}`)}>Copy</button>
              <b className="adm-vis__count">{stats.bySource[s] || 0}</b>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <h3>2. Message to send</h3>
        <p className="adm-vis__help">This text is pre-filled when you click WhatsApp or Email. <code>{'{name}'}</code> becomes the visitor’s name. You can still edit it before sending.</p>
        <textarea className="adm-vis__tpl" rows={3} value={tpl} onChange={(e) => setTpl(e.target.value)} />
      </div>

      <div className="adm-card">
        <h3>3. People who visited</h3>
        <div className="adm-vis__filters">
          <select value={src} onChange={(e) => setSrc(e.target.value)}>
            <option value="all">All sources ({stats.total})</option>
            {sortedSources.map(([s, n]) => <option key={s} value={s}>{s} ({n})</option>)}
          </select>
          <label className="adm-vis__check"><input type="checkbox" checked={onlyLeads} onChange={(e) => setOnlyLeads(e.target.checked)} /> Only people who left details</label>
          <button className="adm-btn adm-btn--sm" onClick={load}>Refresh</button>
        </div>

        {loading ? <div className="adm-empty">Loading…</div> : shown.length === 0 ? <div className="adm-empty">No visitors here yet.</div> : (
          <div className="adm-vis__table">
            {shown.map((v) => (
              <div className={`adm-vis__row${v.contacted ? ' contacted' : ''}`} key={v._id}>
                <div className="adm-vis__who">
                  <b>{v.name || 'Anonymous visitor'}</b>
                  <small>{new Date(v.lastVisitAt).toLocaleString()} · {v.visitCount} visit{v.visitCount > 1 ? 's' : ''} · {v.device}</small>
                </div>
                <div className="adm-vis__src"><span className="adm-chip">{v.source}</span>{(v.sources || []).filter((s) => s !== v.source).map((s) => <span className="adm-chip" key={s}>{s}</span>)}</div>
                <div className="adm-vis__contact">
                  {v.email && <a href={`mailto:${v.email}`}>{v.email}</a>}
                  {v.whatsapp && <a href={waLink(v.whatsapp, message(v))} target="_blank" rel="noopener noreferrer">{v.whatsapp}</a>}
                  {!v.email && !v.whatsapp && <small>No details left</small>}
                </div>
                <div className="adm-vis__actions">
                  {v.whatsapp && <a className="adm-btn adm-btn--sm adm-btn--primary" href={waLink(v.whatsapp, message(v))} target="_blank" rel="noopener noreferrer" onClick={() => !v.contacted && toggle(v)}>WhatsApp</a>}
                  {v.email && <a className="adm-btn adm-btn--sm" href={`mailto:${v.email}?subject=${encodeURIComponent('Regarding your web development project')}&body=${encodeURIComponent(message(v))}`} onClick={() => !v.contacted && toggle(v)}>Email</a>}
                  {v.name && <button className="adm-btn adm-btn--sm" onClick={() => toggle(v)}>{v.contacted ? 'Contacted ✓' : 'Mark contacted'}</button>}
                  <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => del(v)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
