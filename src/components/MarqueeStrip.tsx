const MARQUEE_ITEMS = [
  'MADE WITH LOVE IN LAGOS',
  'SUPPORTS CLARETIAN MISSION',
  'NATIONWIDE DELIVERY',
  'QUALITY YOU CAN TRUST',
  'WHOLESALE & RETAIL',
  'CLEANLINESS IS CLOSE TO GODLINESS',
];

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Store highlights"
      className="overflow-hidden border-y border-black/10 bg-[#C9A86A] py-3 text-[#0A0A0A]"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-display text-xs font-extrabold tracking-[0.2em] uppercase sm:text-sm">
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-10">
            <span>{text}</span>
            <span aria-hidden="true" className="text-[#0A0A0A]/45">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
