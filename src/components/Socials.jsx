import { IconGithub, IconLinkedin, IconInstagram, IconFacebook, IconMail, IconWhatsapp } from './Icons.jsx';

// Builds the real URL from whatever the admin typed in Site Settings.
const web = (v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`);
const wa = (v) => (/^https?:\/\//i.test(v) ? v : `https://wa.me/${String(v).replace(/\D/g, '')}`);

export function socialLinks(settings = {}) {
  const t = (k) => String(settings[k] || '').trim();
  const list = [
    { key: 'github', label: 'GitHub', Icon: IconGithub, href: t('github') && web(t('github')) },
    { key: 'linkedin', label: 'LinkedIn', Icon: IconLinkedin, href: t('linkedin') && web(t('linkedin')) },
    { key: 'instagram', label: 'Instagram', Icon: IconInstagram, href: t('instagram') && web(t('instagram')) },
    { key: 'facebook', label: 'Facebook', Icon: IconFacebook, href: t('facebook') && web(t('facebook')) },
    { key: 'whatsapp', label: 'WhatsApp', Icon: IconWhatsapp, href: t('whatsapp') && wa(t('whatsapp')) },
    { key: 'email', label: 'Email', Icon: IconMail, href: t('email') && `mailto:${t('email')}`, internal: true }
  ];
  return list.filter((s) => s.href);
}

// Row of round social icons. Only the links filled in the admin panel are shown.
export default function Socials({ settings, className = '', size = 20 }) {
  const items = socialLinks(settings);
  if (!items.length) return null;
  return (
    <div className={`socials ${className}`}>
      {items.map(({ key, label, Icon, href, internal }) => (
        <a
          key={key}
          href={href}
          className={`social-circle social-circle--${key}`}
          title={label}
          aria-label={label}
          {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}
