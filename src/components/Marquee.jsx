export default function Marquee({ settings }) {
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        <span>{settings.marquee}</span>{' '}
        <span>{settings.marquee}</span>
      </div>
    </div>
  );
}
