import { SectionLabel } from "./About";

const steps = [
  { n: "01", t: "Design Consultation", d: "We understand the brand, the brief, and the audience." },
  { n: "02", t: "Fabric Selection", d: "GSM, blend, hand-feel and color matched to brief." },
  { n: "03", t: "Printing / Embroidery", d: "DTF, DTG, screen, or stitched — proofed and approved." },
  { n: "04", t: "Quality Inspection", d: "Stitch by stitch QC. Defects out, only the best in." },
  { n: "05", t: "Packaging", d: "Branded poly bags, hangtags, and inserts as required." },
  { n: "06", t: "Delivery", d: "PAN-India dispatch with tracking. International on request." },
];

export default function Process() {
  return (
    <section id="process" className="bg-bone py-20 md:py-32 border-t border-ink/10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="06" title="Manufacturing Process" />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              Six steps from{" "}
              <span className="bg-ember text-bone px-2">brief</span> to{" "}
              <span className="bg-ink text-lime px-2">box</span>.
            </h2>
          </div>
        </div>

        <div className="mt-14 relative">
          {/* desktop line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-ink/15" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                {/* node */}
                <div className="hidden lg:flex absolute top-9 left-1/2 -translate-x-1/2 size-7 rounded-full bg-bone border-2 border-ink items-center justify-center">
                  <span className="size-2 bg-ember rounded-full" />
                </div>
                <div className="lg:pt-20">
                  <div className="font-mono text-xs text-mute">STEP / {s.n}</div>
                  <h3 className="font-display font-bold text-xl md:text-2xl mt-2 leading-tight">
                    {s.t}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.d}</p>
                </div>
                {/* mobile arrow */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center text-ember text-xl my-2">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Factory image strip */}
        <div className="mt-16 grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 md:col-span-5 rounded-3xl overflow-hidden aspect-[4/3] relative group">
            <img
              src="https://images.pexels.com/photos/31019572/pexels-photo-31019572.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
              alt="Factory"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 to-transparent" />
            <span className="absolute top-4 left-4 tag bg-bone">Stitching Line</span>
          </div>
          <div className="col-span-12 md:col-span-4 rounded-3xl overflow-hidden aspect-[4/3] relative group">
            <img
              src="https://images.pexels.com/photos/31199564/pexels-photo-31199564.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
              alt="Operator"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/50 to-transparent" />
            <span className="absolute top-4 left-4 tag bg-lime border-lime">Operator</span>
          </div>
          <div className="col-span-12 md:col-span-3 rounded-3xl bg-ink text-bone p-7 flex flex-col justify-between aspect-[4/3]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">In-House Capacity</span>
              <div className="font-display font-bold text-4xl md:text-5xl mt-2 text-lime">
                4,500
              </div>
              <div className="font-mono text-xs text-bone/60 mt-1">pieces / day</div>
            </div>
            <div className="text-bone/70 text-sm">
              Audited facilities, ethical labor, full traceability from yarn to ship.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
