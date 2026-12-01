import { useState } from 'react';
import { api } from '../api.js';
import { playSfx } from '../sfx.js';
import { useT } from '../i18n.js';
import { sendLead } from '../tracker.js';
import Socials from './Socials.jsx';
import { IconMail, IconLinkedin, IconPin, IconSend, IconCheck } from './Icons.jsx';

export default function Contact({ settings }) {
  const t = useT();
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', service: 'mern', message: '' });
  const [sending, setSending] = useState(false);
  const [alert, setAlert] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    playSfx('click');
    setSending(true);
    try {
      const { whatsapp, ...msg } = form;
      await api.post('/messages', msg);
      // also save name / email / WhatsApp + traffic source in the admin Visitors page
      sendLead({ name: form.name, email: form.email, whatsapp, message: form.message }).catch(() => {});
      setAlert({ ok: true, name: form.name });
      setForm({ name: '', email: '', whatsapp: '', service: 'mern', message: '' });
    } catch (err) {
      setAlert({ ok: false, text: err.message || t('form_error') });
    } finally {
      setSending(false);
      setTimeout(() => setAlert(null), 7000);
    }
  };

  return (
    <section id="contact" className="section contact">
          <div className="section__inner">
            <div className="block-head">
              <div className="block-head__side">
                <span className="block-head__label">{t('contact_label')}</span>
                <div className="block-head__line"></div>
              </div>
              <h2 className="block-head__title">{t('contact_title')} <em>{t('contact_title_em')}</em></h2>
            </div>
            <div className="contact__grid">
              <div className="contact__info">
                <h3 className="contact__heading">{t('contact_heading')}</h3>
                <p className="contact__lead">
                  {t('contact_lead')}
                </p>
                <div className="contact__list">
                  {settings.email && <a href={`mailto:${settings.email}`} className="contact-item">
                    <span className="contact-item__icon"><IconMail size={22} /></span>
                    <div>
                      <span className="contact-item__label">{t('contact_email_label')}</span>
                      <span className="contact-item__val">{settings.email}</span>
                    </div>
                  </a>}
                  {settings.linkedin && <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item">
                    <span className="contact-item__icon"><IconLinkedin size={22} /></span>
                    <div>
                      <span className="contact-item__label">{t('contact_linkedin_label')}</span>
                      <span className="contact-item__val">{String(settings.linkedin).replace(/^https?:\/\/(www\.)?/, '')}</span>
                    </div>
                  </a>}
                  {settings.location && <div className="contact-item">
                      <span className="contact-item__icon"><IconPin size={22} /></span>
                      <div>
                        <span className="contact-item__label">{t('contact_location_label')}</span>
                        <span className="contact-item__val">{settings.location}</span>
                      </div>
                    </div>}
                </div>
                <Socials settings={settings} className="contact__socials" size={20} />
              </div>
              <div className="contact__form-panel">
                <form id="contactForm" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="cName">{t('form_name')}</label>
                    <input type="text" id="cName" placeholder={t('form_name_placeholder')} required value={form.name} onChange={set('name')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cEmail">{t('form_email')}</label>
                    <input type="email" id="cEmail" placeholder={t('form_email_placeholder')} required value={form.email} onChange={set('email')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cWhatsapp">{t('form_whatsapp')} <small>{t('form_optional')}</small></label>
                    <input type="tel" id="cWhatsapp" placeholder={t('form_whatsapp_placeholder')} value={form.whatsapp} onChange={set('whatsapp')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cService">{t('form_service')}</label>
                    <select id="cService" value={form.service} onChange={set('service')}>
                      <option value="mern">{t('form_service_mern')}</option>
                      <option value="frontend">{t('form_service_frontend')}</option>
                      <option value="backend">{t('form_service_backend')}</option>
                      <option value="hiring">{t('form_service_hiring')}</option>
                      <option value="other">{t('form_service_other')}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="cMessage">{t('form_message')}</label>
                    <textarea id="cMessage" rows="4" placeholder={t('form_message_placeholder')} required value={form.message} onChange={set('message')}></textarea>
                  </div>
                  <button type="submit" className="btn btn--primary btn--lg w-full" disabled={sending}>
                    <span className="btn__text">{sending ? t('form_sending') : <>{t('form_send')} <IconSend size={18} /></>}</span>
                    <span className="btn__shine"></span>
                  </button>
                  <div id="contactAlert" className={`contact-alert${alert ? ' active' : ''}`}>
                    {alert && (alert.ok
                      ? <><IconCheck size={16} /> {t('form_success_1')} <strong>{alert.name}</strong>{t('form_success_2')} <strong>{settings.email}</strong>. {settings.name} {t('form_success_3')}</>
                      : <>⚠ {alert.text}</>)}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
  );
}
