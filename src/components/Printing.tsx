

const services = [
  {
    code: "P/01",
    name: "DTF Printing",
    desc: "Direct-to-Film transfers. Vibrant, durable, fabric-agnostic. Perfect for full-color art on dark or light blanks.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="6" y="10" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M10 14h28M10 18h20M10 22h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="28" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    code: "P/02",
    name: "DTG Printing",
    desc: "Direct-to-Garment for ultra-soft, photo-real prints — ideal for short runs and detailed creator artwork.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M12 14l8-6h8l8 6-4 6h-4v18H20V20h-4l-4-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="24" cy="28" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    code: "P/03",
    name: "Embroidery",
    desc: "Multi-head stitching with woven precision. Premium polos, jackets, caps and corporate uniforms.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" />
        <path d="M14 24h20M24 14v20M18 18l12 12M30 18 18 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    code: "P/04",
    name: "Screen Printing",
    desc: "The classic. Bold, opaque, cost-effective for high-volume drops with crisp solid colors.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="8" y="10" width="32" height="20" rx="1" stroke="currentColor" strokeWidth="2" />
        <path d="M14 34v6M34 34v6M12 22h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    code: "P/05",
    name: "Heat Transfer",
    desc: "Flex, flock and reflective vinyl. Numbers, names, and athletic-grade graphics that last.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 6c4 6 10 8 10 16a10 10 0 1 1-20 0c0-8 6-10 10-16Z" stroke="currentColor" strokeWidth="2" />
        <path d="M20 28a4 4 0 0 0 8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Printing() {
  return (
    <section id="printing" className="relative bg-ink text-bone py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
      <div className="absolute -top-32 right-10 size-[400px] rounded-full bg-ember/20 blur-3xl" />
      <div className="absolute bottom-0 left-10 size-[500px] rounded-full bg-lime/10 blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3 text-bone">
            <div className="flex md:flex-col items-baseline md:items-start gap-3">
              <span className="font-mono text-xs text-bone/60">[ 03 ]</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Printing Services</span>
              <span className="hidden md:block w-12 h-px bg-bone/30 mt-2" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              Five techniques.{" "}
              <span className="text-lime">One obsession</span> — making your art
              outlive the trend.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-6">
          {services.map((s, i) => (
            <div
              key={s.code}
              className={`col-span-12 md:col-span-6 lg:col-span-4 rounded-3xl border border-bone/15 p-7 md:p-8 hover:border-lime transition-all group bg-ink-2/40 ${
                i === 0 ? "lg:col-span-4" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="size-14 rounded-2xl bg-bone text-ink flex items-center justify-center group-hover:bg-lime transition-colors">
                  <div className="size-7">{s.icon}</div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
                  {s.code}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl md:text-3xl mt-6">{s.name}</h3>
              <p className="mt-3 text-bone/70 leading-relaxed text-sm md:text-base">{s.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                Sample Available
                <span>→</span>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="col-span-12 lg:col-span-8 rounded-3xl bg-lime text-ink p-8 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="tag bg-ink text-lime border-ink">Not sure which?</span>
              <h3 className="font-display font-bold text-3xl md:text-4xl mt-4 max-w-lg leading-tight">
                Send us your artwork — we'll recommend the right print method, free.
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-ink text-bone px-6 py-3.5 rounded-full font-medium hover:bg-ember transition self-start md:self-end shrink-0"
            >
              Send Artwork →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
