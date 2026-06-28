import { SectionLabel } from "./About";

const industries = [
  { n: "Startups", e: "🚀" },
  { n: "Corporates", e: "🏢" },
  { n: "Schools", e: "🎒" },
  { n: "Colleges", e: "🎓" },
  { n: "Sports Teams", e: "⚽" },
  { n: "Cafés & Restaurants", e: "☕" },
  { n: "NGOs", e: "🤝" },
  { n: "Events", e: "🎤" },
  { n: "Influencers", e: "📸" },
  { n: "Clothing Brands", e: "👕" },
];

export default function Industries() {
  return (
    <section className="bg-bone-2 py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="05" title="Industries We Serve" />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              Whoever you are — we've{" "}
              <span className="underline decoration-ember decoration-[6px] underline-offset-[10px]">
                dressed
              </span>{" "}
              someone like you.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {industries.map((it, i) => (
            <div
              key={it.n}
              className="aspect-square rounded-2xl bg-bone border border-ink/10 p-5 flex flex-col justify-between hover:bg-ink hover:text-bone transition-all group"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl md:text-4xl">{it.e}</span>
                <span className="font-mono text-[10px] opacity-50">
                  /{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-base md:text-xl leading-tight">
                  {it.n}
                </h3>
                <div className="mt-2 flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest opacity-60 group-hover:text-lime">
                  Active <span className="size-1 rounded-full bg-current" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
