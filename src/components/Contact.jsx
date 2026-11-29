import { useState } from 'react';
import { api } from '../api.js';
import { playSfx } from '../sfx.js';
import { sendLead } from '../tracker.js';
import Socials from './Socials.jsx';
import { IconMail, IconLinkedin, IconPin, IconSend, IconCheck } from './Icons.jsx';

export default function Contact({ settings }) {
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
      setAlert({ ok: false, text: err.message || 'Could not send message. Please try again.' });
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
                <span className="block-head__label">COLLABORATION // 07</span>
                <div className="block-head__line"></div>
              </div>
              <h2 className="block-head__title">Let's Build Something <em>Extraordinary</em></h2>
            </div>
            <div className="contact__grid">
              <div className="contact__info">
                <h3 className="contact__heading">Have a project in mind or an open role?</h3>
                <p className="contact__lead">
                  I am currently open to full-time roles, contracts, and freelance projects. Reach out directly or send a message through the form!
                </p>
                <div className="contact__list">
                  <a href={`mailto:${settings.email}`} className="contact-item">
                    <span className="contact-item__icon"><IconMail size={22} /></span>
                    <div>
                      <span className="contact-item__label">Direct Email</span>
                      <span className="contact-item__val">{settings.email}</span>
                    </div>
                  </a>
                  {settings.linkedin && <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item">
                    <span className="contact-item__icon"><IconLinkedin size={22} /></span>
                    <div>
                      <span className="contact-item__label">LinkedIn Profile</span>
                      <span className="contact-item__val">{String(settings.linkedin).replace(/^https?:\/\/(www\.)?/, '')}</span>
                    </div>
                  </a>}
                  <div className="contact-item">
                    <span className="contact-item__icon"><IconPin size={22} /></span>
                    <div>
                      <span className="contact-item__label">Location</span>
                      <span className="contact-item__val">{settings.location}</span>
                    </div>
                  </div>
                </div>
                <Socials settings={settings} className="contact__socials" size={20} />
              </div>
              <div className="contact__form-panel">
                <form id="contactForm" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="cName">Your Name</label>
                    <input type="text" id="cName" placeholder="Muhammad Ali" required value={form.name} onChange={set('name')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cEmail">Your Email</label>
                    <input type="email" id="cEmail" placeholder="ali@example.com" required value={form.email} onChange={set('email')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cWhatsapp">WhatsApp Number <small>(optional)</small></label>
                    <input type="tel" id="cWhatsapp" placeholder="+92 300 1234567" value={form.whatsapp} onChange={set('whatsapp')} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cService">Service Needed</label>
                    <select id="cService" value={form.service} onChange={set('service')}>
                      <option value="mern">MERN Stack Web Application</option>
                      <option value="frontend">React.js &amp; Responsive UI</option>
                      <option value="backend">Node.js &amp; Express REST Backend</option>
                      <option value="hiring">Full-Time / Freelance Hiring</option>
                      <option value="other">General Discussion</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="cMessage">Project Details</label>
                    <textarea id="cMessage" rows="4" placeholder="Tell me about your project, timeline, or requirement..." required value={form.message} onChange={set('message')}></textarea>
                  </div>
                  <button type="submit" className="btn btn--primary btn--lg w-full" disabled={sending}>
                    <span className="btn__text">{sending ? 'Sending...' : <>Send Message <IconSend size={18} /></>}</span>
                    <span className="btn__shine"></span>
                  </button>
                  <div id="contactAlert" className={`contact-alert${alert ? ' active' : ''}`}>
                    {alert && (alert.ok
                      ? <><IconCheck size={16} /> Thank you, <strong>{alert.name}</strong>! Your message has been routed to <strong>{settings.email}</strong>. {settings.name} will get in touch with you shortly!</>
                      : <>⚠ {alert.text}</>)}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
  );
}
