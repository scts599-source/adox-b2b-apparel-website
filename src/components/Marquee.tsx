const items = [
  "Oversized Tees",
  "Hoodies",
  "DTF Printing",
  "Embroidery",
  "White-Label",
  "Corporate Kits",
  "Campus Drops",
  "Anime Collections",
  "Polo T-Shirts",
  "Screen Printing",
  "Bulk Orders",
  "Creator Merch",
];

export default function Marquee() {
  return (
    <section className="bg-ink text-bone border-y border-ink py-5 overflow-hidden">
      <div className="flex">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {[...items, ...items].map((t, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-2xl md:text-4xl font-semibold whitespace-nowrap">
                {t}
              </span>
              <span className="text-lime text-2xl md:text-4xl">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
