import { useCallback, useEffect, useState } from 'react';
import { DynamicIcon } from '../components/Icons.jsx';
import { api, assetUrl } from '../api.js';
import Field from './Fields.jsx';

const toForm = (fields, item) => {
  const out = {};
  fields.forEach((f) => {
    let v = item ? item[f.name] : f.default;
    if (Array.isArray(v)) v = v.join(', ');
    out[f.name] = v ?? (f.type === 'checkbox' ? false : '');
  });
  return out;
};

/**
 * Generic "add / edit / delete" screen. Configure it with an endpoint and a list of fields.
 */
export default function Manager({ title, subtitle, endpoint, fields, describe, onToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);   // null | 'new' | item
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try { setItems((await api.get(endpoint)).data); }
    catch (e) { onToast(e.message, true); }
    setLoading(false);
  }, [endpoint, onToast]);

  useEffect(() => { setLoading(true); setEditing(null); load(); }, [load]);

  const openNew = () => { setForm(toForm(fields, null)); setEditing('new'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openEdit = (it) => { setForm(toForm(fields, it)); setEditing(it); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = editing === 'new' ? await api.post(endpoint, form) : await api.put(`${endpoint}/${editing._id}`, form);
      onToast(res.message || 'Saved ✓');
      setEditing(null);
      load();
    } catch (err) { onToast(err.message, true); }
    setSaving(false);
  };

  const remove = async (it) => {
    if (!window.confirm('Delete this item permanently?')) return;
    try { onToast((await api.del(`${endpoint}/${it._id}`)).message || 'Deleted'); load(); }
    catch (err) { onToast(err.message, true); }
  };

  return (
    <>
      <div className="adm-top">
        <div><h1>{title}</h1><p>{subtitle}</p></div>
        {!editing && <button className="adm-btn adm-btn--primary" onClick={openNew}>＋ Add new</button>}
      </div>

      {editing && (
        <form className="adm-card" onSubmit={save}>
          <h3>{editing === 'new' ? 'Add new' : 'Edit'} — {title}</h3>
          <div className="adm-form">
            {fields.map((f) => (
              <Field key={f.name} f={f} value={form[f.name]} onToast={onToast}
                onChange={(val) => setForm((s) => ({ ...s, [f.name]: val }))} />
            ))}
          </div>
          <div className="adm-actions">
            <button className="adm-btn adm-btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
            <button type="button" className="adm-btn" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="adm-card">
        {loading ? <div className="adm-empty">Loading…</div> : items.length === 0 ? (
          <div className="adm-empty">Nothing here yet. Click “Add new”.</div>
        ) : (
          <div className="adm-list">
            {items.map((it) => {
              const d = describe(it);
              return (
                <div className="adm-item" key={it._id}>
                  <div className="adm-item__icon">{d.image ? <img src={assetUrl(d.image)} alt="" /> : <DynamicIcon value={d.icon} size={22} />}</div>
                  <div className="adm-item__body">
                    <div className="adm-item__title">{d.title}</div>
                    <div className="adm-item__meta">{d.meta}</div>
                  </div>
                  {d.chip && <span className="adm-chip">{d.chip}</span>}
                  <div className="adm-item__ops">
                    <button className="adm-btn adm-btn--sm" onClick={() => openEdit(it)}>Edit</button>
                    <button className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => remove(it)}>Delete</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
