import { useState } from 'react';
import { api, assetUrl } from '../api.js';

// One input for every field type used by the admin forms.
export default function Field({ f, value, onChange, onToast }) {
  const [busy, setBusy] = useState(false);
  const v = value ?? '';

  if (f.type === 'checkbox') {
    return (
      <div className="adm-field adm-check">
        <input id={f.name} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
        <label htmlFor={f.name}>{f.label}</label>
      </div>
    );
  }

  if (f.type === 'image') {
    const pick = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      setBusy(true);
      try {
        const res = await api.upload(file);
        onChange(f.multiple && v ? `${v},${res.url}` : res.url);
        onToast?.('Image uploaded ✓');
      } catch (err) { onToast?.(err.message, true); }
      setBusy(false);
      e.target.value = '';
    };
    return (
      <div className="adm-field adm-field--wide">
        <label>{f.label}</label>
        <div className="adm-img">
          {v && String(v).split(',').map((u) => u.trim()).filter(Boolean).map((u) => <img key={u} src={assetUrl(u)} alt="" />)}
          <input type="file" accept="image/*" onChange={pick} disabled={busy} />
          {v && <button type="button" className="adm-btn adm-btn--sm adm-btn--danger" onClick={() => onChange('')}>Remove</button>}
        </div>
        <input type="text" placeholder="…or paste an image URL" value={v} onChange={(e) => onChange(e.target.value)} />
        {f.hint && <small>{f.hint}</small>}
      </div>
    );
  }

  const cls = `adm-field${f.wide || f.type === 'textarea' ? ' adm-field--wide' : ''}`;
  return (
    <div className={cls}>
      <label htmlFor={f.name}>{f.label}{f.required ? ' *' : ''}</label>
      {f.type === 'textarea' ? (
        <textarea id={f.name} rows={f.rows || 4} required={f.required} value={v} onChange={(e) => onChange(e.target.value)} />
      ) : f.type === 'select' ? (
        <select id={f.name} value={v} onChange={(e) => onChange(e.target.value)}>
          {f.options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
        </select>
      ) : (
        <input id={f.name} type={f.type === 'number' ? 'number' : 'text'} min={f.min} max={f.max} required={f.required}
          placeholder={f.placeholder} value={v} onChange={(e) => onChange(f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)} />
      )}
      {f.hint && <small>{f.hint}</small>}
    </div>
  );
}
