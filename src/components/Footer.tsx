export default function Footer() {
  return (
    <footer className="bg-ink text-bone pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        {/* Giant wordmark */}
        <div className="border-b border-bone/15 pb-10 mb-10">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2 className="font-display font-extrabold text-[22vw] md:text-[18vw] lg:text-[16vw] leading-[0.85] tracking-[-0.05em]">
              <span className="text-bone">AD</span>
              <span className="text-lime italic">O</span>
              <span className="text-bone">X</span>
              <span className="text-ember">.</span>
            </h2>
            <div className="hidden md:block max-w-xs text-right">
              <p className="font-display text-lg leading-snug">
                Premium apparel, built in India — for brands ready to be worn with
                pride.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 md:gap-10">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-9 bg-bone rounded-md flex items-center justify-center">
                <span className="text-ink font-display font-extrabold text-lg leading-none">A</span>
              </div>
              <span className="font-display font-bold text-xl">ADOX Apparel Co.</span>
            </div>
            <p className="text-bone/70 text-sm leading-relaxed max-w-sm">
              A modern Indian B2B apparel manufacturer producing premium-quality
              custom clothing for the brands of tomorrow.
            </p>
          </div>

          <FooterCol
            title="Catalog"
            links={["Oversized Tees", "Hoodies", "Polos", "Sweatshirts", "Jackets"]}
          />
          <FooterCol
            title="Services"
            links={["DTF Printing", "DTG Printing", "Embroidery", "Screen Print", "White Label"]}
          />
          <FooterCol
            title="Contact"
            links={["80887 03557", "xavitimes1@gmail.com", "Bengaluru, India"]}
          />
        </div>

        <div className="mt-14 pt-6 border-t border-bone/15 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-bone/50">
          <span>© {new Date().getFullYear()} ADOX Apparel Co. — All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-lime blink" /> Now accepting Q1 / 2026 production slots
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="col-span-6 md:col-span-2 lg:col-span-2">
      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50 mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm hover:text-lime transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
