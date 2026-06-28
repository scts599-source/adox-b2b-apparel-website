import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#offer", label: "Catalog" },
  { href: "#printing", label: "Printing" },
  { href: "#process", label: "Process" },
  { href: "#solutions", label: "Solutions" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-bone/80 border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="size-9 bg-ink rounded-md flex items-center justify-center">
              <span className="text-lime font-display font-extrabold text-lg leading-none">A</span>
            </div>
            <div className="absolute -top-1 -right-1 size-2.5 rounded-full bg-ember border border-bone" />
          </div>
          <div className="leading-none">
            <div className="font-display font-extrabold text-xl tracking-tight">ADOX</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">Apparel Co.</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-sm font-medium text-ink/80 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-ink text-bone text-sm font-medium px-4 py-2.5 rounded-full hover:bg-ember transition-colors"
          >
            Get a Quote
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden size-10 rounded-full bg-ink text-bone flex items-center justify-center"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`block w-4 h-px bg-bone transition ${open ? "rotate-45 translate-y-[3px]" : ""}`} />
              <span className={`block w-4 h-px bg-bone transition ${open ? "-rotate-45 -translate-y-[3px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-bone border-t border-ink/10 px-5 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-base font-medium border-b border-ink/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 bg-ink text-bone text-center py-3 rounded-full font-medium"
          >
            Get a Quote →
          </a>
        </div>
      )}
    </header>
  );
}
