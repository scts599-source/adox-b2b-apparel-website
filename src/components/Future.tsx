

const future = [
  "In-house Manufacturing",
  "Nationwide Distribution",
  "Corporate Uniform Division",
  "Retail Stores",
  "International Shipping",
];

export default function Future() {
  return (
    <section className="bg-ink text-bone py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />
      <div className="absolute top-20 right-0 size-[400px] rounded-full bg-lime/10 blur-3xl" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="flex md:flex-col items-baseline md:items-start gap-3">
              <span className="font-mono text-xs text-bone/60">[ 08 ]</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Future Expansion</span>
              <span className="hidden md:block w-12 h-px bg-bone/30 mt-2" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              The roadmap to becoming{" "}
              <span className="text-lime">India's apparel partner</span> — at every
              scale.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-px bg-bone/10 rounded-3xl overflow-hidden border border-bone/15">
          {future.map((f, i) => (
            <div
              key={f}
              className="bg-ink p-7 md:p-8 hover:bg-ember transition-colors flex flex-col gap-6 min-h-[200px] md:min-h-[260px]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
                  YR / {2026 + Math.floor(i / 2)}
                </span>
                <span className="font-mono text-[10px] text-lime">●</span>
              </div>
              <div className="font-display font-bold text-2xl md:text-3xl leading-tight mt-auto">
                {f}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
                {i === 0 ? "Active" : i === 1 ? "Q3 Rollout" : "Planned"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
