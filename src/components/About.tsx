export default function About() {
  return (
    <section id="about" className="relative bg-bone py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10">
          {/* left label */}
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="01" title="About Us" />
          </div>

          {/* heading + copy */}
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              We build apparel that{" "}
              <span className="text-ember italic font-medium">people</span> are proud
              to wear — and brands are proud to ship.
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mt-10 md:mt-14 max-w-4xl">
              <p className="text-base md:text-lg text-ink/75 leading-relaxed">
                ADOX is a modern Indian apparel brand focused on delivering
                premium-quality clothing that combines comfort, creativity, and
                individuality.
              </p>
              <p className="text-base md:text-lg text-ink/75 leading-relaxed">
                Our mission is to create products that customers proudly wear —
                while helping businesses, institutions, and creators build their
                own identity through customized apparel.
              </p>
            </div>

            {/* Vision card */}
            <div className="mt-12 md:mt-16 grid grid-cols-12 gap-4 md:gap-6">
              <div className="col-span-12 md:col-span-7 relative rounded-3xl bg-ink text-bone p-8 md:p-10 overflow-hidden noise">
                <div className="absolute inset-0 bg-grid-dark opacity-40" />
                <div className="relative">
                  <span className="tag bg-lime text-ink border-lime">Our Vision</span>
                  <p className="mt-6 font-display text-2xl md:text-3xl lg:text-4xl leading-[1.1]">
                    To become one of{" "}
                    <span className="text-lime">India's leading</span> youth
                    lifestyle brands — combining{" "}
                    <span className="underline decoration-ember decoration-4 underline-offset-4">
                      innovative design
                    </span>
                    , premium quality, and an exceptional customer experience.
                  </p>
                </div>
              </div>

              <div className="col-span-12 md:col-span-5 flex flex-col gap-4 md:gap-6">
                <Mini label="Quality" value="Premium-grade fabrics, sampled twice." tone="bone" />
                <Mini label="Speed" value="Production cycles in days, not weeks." tone="lime" />
                <Mini label="Scale" value="From 25 to 10,000+ piece runs." tone="ember" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="sticky top-24 flex md:flex-col items-baseline md:items-start gap-3">
      <span className="font-mono text-xs text-mute">[ {n} ]</span>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink">
        {title}
      </span>
      <span className="hidden md:block w-12 h-px bg-ink/30 mt-2" />
    </div>
  );
}

function Mini({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "bone" | "lime" | "ember";
}) {
  const cls =
    tone === "lime"
      ? "bg-lime text-ink"
      : tone === "ember"
      ? "bg-ember text-bone"
      : "bg-bone-2 text-ink";
  return (
    <div className={`rounded-2xl p-5 md:p-6 ${cls} border border-ink/10`}>
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">{label}</div>
      <div className="font-display text-lg md:text-xl mt-1.5 leading-snug">{value}</div>
    </div>
  );
}

export { SectionLabel };
