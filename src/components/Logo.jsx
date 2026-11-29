import { assetUrl } from '../api.js';

// Logo image comes from the backend (Site Settings -> Logo).
export default function Logo({ src, size = 40, className = '' }) {
  if (!src) return null;
  return <img src={assetUrl(src)} width={size} height={size} alt="logo" className={`mj-logo ${className}`} />;
}
