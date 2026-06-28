import { SectionLabel } from "./About";

const sols = [
  {
    n: "S/01",
    t: "Bulk Orders",
    d: "Customized apparel solutions for organizations requiring large-volume production with consistent quality across every piece.",
    pts: ["Tiered bulk pricing", "Repeatable QC standard", "Dedicated production slot"],
    tone: "bone",
  },
  {
    n: "S/02",
    t: "White Label Manufacturing",
    d: "Launch your own clothing brand while we handle production, printing, packaging, and fulfillment — your label on every piece.",
    pts: ["Custom neck-tags & care labels", "Branded packaging", "Pick-and-pack fulfillment"],
    tone: "lime",
  },
  {
    n: "S/03",
    t: "Merchandise Solutions",
    d: "We help creators, educational institutions, and businesses build memorable merchandise collections people actually want to wear.",
    pts: ["Drop strategy & design", "Limited-edition runs", "End-to-end campaign support"],
    tone: "ember",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="bg-bone py-20 md:py-32 border-t border-ink/10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="07" title="Business Solutions" />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              Three ways to{" "}
              <span className="italic font-medium text-ember">grow with us.</span>
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-6">
          {sols.map((s) => {
            const tone =
              s.tone === "lime"
                ? "bg-lime text-ink"
                : s.tone === "ember"
                ? "bg-ember text-bone"
                : "bg-bone-2 text-ink";
            return (
              <div
                key={s.n}
                className={`col-span-12 md:col-span-4 rounded-3xl p-7 md:p-9 ${tone} border border-ink/10 flex flex-col relative overflow-hidden noise min-h-[420px]`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs opacity-70">{s.n}</span>
                  <span className="size-10 rounded-full bg-ink text-bone flex items-center justify-center">↗</span>
                </div>
                <h3 className="font-display font-bold text-3xl md:text-4xl mt-10 leading-[1.05]">
                  {s.t}
                </h3>
                <p className="mt-4 opacity-80 leading-relaxed text-sm md:text-base">{s.d}</p>
                <ul className="mt-auto pt-6 space-y-2">
                  {s.pts.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm">
                      <span className="size-1.5 rounded-full bg-current opacity-70" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
