import { SectionLabel } from "./About";

const reasons = [
  { t: "Premium Fabric Quality", d: "Bio-washed cottons, heavyweight blends, GSM-tested in-house." },
  { t: "High-Quality Printing", d: "Color-matched proofs and wash-tested durability." },
  { t: "Custom Design Support", d: "In-house designers to refine your artwork — free." },
  { t: "Low MOQ", d: "Start from just 25 pieces per design." },
  { t: "Bulk Order Discounts", d: "Tiered pricing for serious volume." },
  { t: "White Label Manufacturing", d: "Your brand on every tag, hangtag, and poly bag." },
  { t: "Fast Production", d: "7–15 day average turnaround, expedited on request." },
  { t: "Reliable Support", d: "A dedicated account manager from sample to ship." },
];

export default function WhyUs() {
  return (
    <section className="bg-bone py-20 md:py-32 border-t border-ink/10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="04" title="Why Partner With Us" />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              Eight reasons brands{" "}
              <span className="italic text-ember font-medium">come back</span> — and
              never look elsewhere.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-3 md:gap-4">
          {reasons.map((r, i) => (
            <div
              key={r.t}
              className={`col-span-12 sm:col-span-6 lg:col-span-3 group relative rounded-2xl border border-ink/15 p-6 hover:bg-ink hover:text-bone transition-all overflow-hidden ${
                i % 5 === 2 ? "bg-lime/40" : "bg-bone"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
                  R/{String(i + 1).padStart(2, "0")}
                </span>
                <Check />
              </div>
              <h3 className="font-display font-bold text-xl md:text-2xl mt-6 leading-tight">
                {r.t}
              </h3>
              <p className="mt-2 text-sm opacity-70 leading-relaxed">{r.d}</p>
              <div className="absolute -bottom-10 -right-10 size-32 rounded-full bg-ember/0 group-hover:bg-ember/30 blur-2xl transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <span className="size-8 rounded-full bg-ink text-lime group-hover:bg-lime group-hover:text-ink flex items-center justify-center transition-colors">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
