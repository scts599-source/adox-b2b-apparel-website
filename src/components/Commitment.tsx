export default function Commitment() {
  return (
    <section className="bg-lime py-20 md:py-32 relative overflow-hidden border-y-2 border-ink">
      <div className="absolute -top-20 -right-20 size-[300px] rounded-full bg-ember/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 size-[300px] rounded-full bg-ink/10 blur-3xl" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 items-center">
          <div className="col-span-12 md:col-span-3">
            <div className="flex md:flex-col items-baseline md:items-start gap-3">
              <span className="font-mono text-xs text-ink/70">[ 09 ]</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink">Our Commitment</span>
              <span className="hidden md:block w-12 h-px bg-ink/40 mt-2" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70 mb-6">
              ✦ We don't simply manufacture clothing.
            </p>
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              We create products that represent{" "}
              <span className="italic font-medium">identity</span>,{" "}
              <span className="italic font-medium">professionalism</span>, and{" "}
              <span className="italic font-medium">quality</span>.
            </h2>
            <div className="mt-10 max-w-3xl border-t-2 border-ink/20 pt-6 flex items-start gap-4">
              <span className="font-display font-bold text-3xl text-ember leading-none">"</span>
              <p className="text-lg md:text-xl text-ink/85 leading-relaxed">
                Every partnership is built on{" "}
                <span className="bg-ink text-lime px-1.5">transparency</span>,{" "}
                <span className="bg-ink text-lime px-1.5">consistency</span>, and
                long-term growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
