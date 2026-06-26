export default function MonogramWatermark({ className = '', size = 'large' }) {
  const sizeClass =
    size === 'large'
      ? 'text-[10rem] sm:text-[14rem] lg:text-[18rem]'
      : 'text-[8rem] sm:text-[10rem]';

  return (
    <div
      className={`pointer-events-none absolute select-none font-serif font-bold leading-none text-shazar-gold/[0.04] ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      S
    </div>
  );
}
