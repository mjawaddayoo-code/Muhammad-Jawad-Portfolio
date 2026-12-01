import { assetUrl } from '../api.js';

// Logo image comes from the backend (Site Settings -> Logo).
export default function Logo({ src, alt = '', size = 40, className = '' }) {
  if (!src) return null;
  return <img src={assetUrl(src)} width={size} height={size} alt={alt} className={`mj-logo ${className}`} />;
}
