export default function Hero() {
  return (
    <section id="top" className="relative bg-bone overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      {/* big lime blob */}
      <div className="absolute -top-32 -right-32 size-[520px] rounded-full bg-lime blur-3xl opacity-50" />
      <div className="absolute -bottom-40 -left-20 size-[420px] rounded-full bg-ember/30 blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-16 md:pb-24">
        {/* top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 md:mb-16">
          <span className="tag bg-bone">
            <span className="size-1.5 rounded-full bg-ember" />
            B2B Apparel Manufacturer · Est. India
          </span>
          <span className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            <span>SS / 26 Collection Open</span>
            <span className="w-8 h-px bg-ink/30" />
            <span>Vol. 01</span>
          </span>
        </div>

        {/* Hero headline */}
        <div className="grid grid-cols-12 gap-y-6 md:gap-x-8 items-end">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="font-display font-extrabold leading-[0.88] tracking-[-0.04em] text-[15vw] md:text-[11vw] lg:text-[9.2vw] xl:text-[160px]">
              Wear the
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">brand</span>
                <span className="absolute inset-x-0 bottom-[10%] h-[28%] bg-lime -z-0 -skew-y-2" />
              </span>{" "}
              you
              <br />
              <span className="italic font-medium text-ember">built.</span>
            </h1>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <p className="text-base md:text-lg text-ink/75 max-w-md leading-relaxed">
              ADOX is a modern Indian apparel house crafting{" "}
              <span className="text-ink font-semibold">premium custom clothing</span>{" "}
              for startups, creators, institutions and corporates — produced in-house,
              printed with precision, delivered on time.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-ink text-bone px-6 py-3.5 rounded-full font-medium hover:bg-ember transition group"
              >
                Start a Project
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#offer"
                className="inline-flex items-center gap-2 bg-bone border border-ink px-6 py-3.5 rounded-full font-medium hover:bg-lime transition"
              >
                Explore Catalog
              </a>
            </div>

            <div className="flex items-center gap-5 pt-2">
              <Stat n="500+" label="Brands Served" />
              <div className="w-px h-10 bg-ink/15" />
              <Stat n="50K+" label="Pieces / Year" />
              <div className="w-px h-10 bg-ink/15" />
              <Stat n="7d" label="Avg. Turnaround" />
            </div>
          </div>
        </div>

        {/* Hero gallery strip */}
        <div className="mt-12 md:mt-20 grid grid-cols-12 gap-3 md:gap-5">
          <HeroCard
            className="col-span-6 md:col-span-3 aspect-[3/4] bg-ink"
            label="Custom Tees"
            tone="lime"
            img="https://images.pexels.com/photos/12922554/pexels-photo-12922554.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
          />
          <HeroCard
            className="col-span-6 md:col-span-3 aspect-[3/4] mt-6 md:mt-10"
            label="Hoodies"
            tone="ember"
            img="https://images.pexels.com/photos/20248584/pexels-photo-20248584.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
          />
          <div className="col-span-12 md:col-span-3 flex flex-col gap-4 justify-center">
            <p className="font-display text-2xl md:text-3xl leading-tight">
              From a single sample to <span className="bg-ink text-lime px-2">10,000+ piece</span> drops.
            </p>
            <p className="text-sm text-mute font-mono uppercase tracking-[0.15em]">
              MOQ from 25 pieces · Bulk pricing on request
            </p>
          </div>
          <HeroCard
            className="col-span-12 md:col-span-3 aspect-[3/4] md:mt-4"
            label="Corporate Kits"
            tone="bone"
            img="https://images.pexels.com/photos/13640870/pexels-photo-13640870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display font-bold text-2xl leading-none">{n}</div>
      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-mute mt-1">{label}</div>
    </div>
  );
}

function HeroCard({
  className,
  label,
  tone,
  img,
}: {
  className: string;
  label: string;
  tone: "lime" | "ember" | "bone";
  img: string;
}) {
  const toneClass =
    tone === "lime"
      ? "bg-lime text-ink"
      : tone === "ember"
      ? "bg-ember text-bone"
      : "bg-bone text-ink border border-ink";
  return (
    <div className={`relative rounded-2xl overflow-hidden group ${className}`}>
      <img
        src={img}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
      <div className="absolute top-3 left-3">
        <span className={`tag ${toneClass}`}>{label}</span>
      </div>
      <div className="absolute bottom-3 right-3 size-9 bg-bone text-ink rounded-full flex items-center justify-center text-sm">
        ↗
      </div>
    </div>
  );
}
