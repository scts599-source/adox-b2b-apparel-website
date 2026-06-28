import { useState } from "react";
import { SectionLabel } from "./About";

type Category = {
  key: string;
  title: string;
  tagline: string;
  items: string[];
  img: string;
  tone: "lime" | "ember" | "bone" | "ink";
};

const cats: Category[] = [
  {
    key: "custom",
    title: "Custom Apparel",
    tagline: "Your tag. Your tee. Your terms.",
    items: [
      "Oversized T-Shirts",
      "Regular Fit T-Shirts",
      "Polo T-Shirts",
      "Hoodies",
      "Sweatshirts",
      "Jackets",
    ],
    img: "https://images.pexels.com/photos/19461584/pexels-photo-19461584.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    tone: "lime",
  },
  {
    key: "corporate",
    title: "Corporate Merchandise",
    tagline: "Apparel that means business.",
    items: [
      "Employee Welcome Kits",
      "Company T-Shirts",
      "Event Merchandise",
      "Conference Apparel",
      "Promotional Products",
    ],
    img: "https://images.pexels.com/photos/13046261/pexels-photo-13046261.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    tone: "ink",
  },
  {
    key: "education",
    title: "Educational Institutions",
    tagline: "From orientation to graduation.",
    items: [
      "College Merchandise",
      "School House T-Shirts",
      "Club Merchandise",
      "Event Apparel",
      "Graduation Merchandise",
    ],
    img: "https://images.pexels.com/photos/18398708/pexels-photo-18398708.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    tone: "ember",
  },
  {
    key: "creator",
    title: "Creator & Brand Merch",
    tagline: "Drop-ready merch for your community.",
    items: [
      "Influencer Merchandise",
      "YouTuber Collections",
      "Gaming Merchandise",
      "Anime Collections",
      "Community Drops",
    ],
    img: "https://images.pexels.com/photos/13640870/pexels-photo-13640870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    tone: "bone",
  },
];

export default function Offer() {
  const [active, setActive] = useState(cats[0].key);
  const current = cats.find((c) => c.key === active)!;

  const toneBg =
    current.tone === "lime"
      ? "bg-lime"
      : current.tone === "ember"
      ? "bg-ember"
      : current.tone === "ink"
      ? "bg-ink text-bone"
      : "bg-bone-2";

  return (
    <section id="offer" className="relative bg-bone py-20 md:py-32 border-t border-ink/10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel n="02" title="What We Offer" />
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
              A full catalog — engineered for{" "}
              <span className="bg-ink text-lime px-2">scale</span>, designed for
              identity.
            </h2>
            <p className="mt-6 text-ink/70 max-w-xl">
              Pick a category to see the lineup. Every piece is available in
              custom colors, prints, embroidery, and woven labels.
            </p>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-12 flex flex-wrap gap-2 md:gap-3">
          {cats.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`px-4 md:px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                active === c.key
                  ? "bg-ink text-bone border-ink"
                  : "bg-bone border-ink/20 text-ink hover:border-ink"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* showcase */}
        <div className="mt-8 grid grid-cols-12 gap-4 md:gap-6">
          <div className={`col-span-12 md:col-span-5 rounded-3xl ${toneBg} p-6 md:p-10 flex flex-col justify-between min-h-[420px] border border-ink/10 noise relative overflow-hidden`}>
            <div className="relative">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
                Category / {String(cats.indexOf(current) + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-bold text-3xl md:text-5xl mt-3 leading-[1.02]">
                {current.title}
              </h3>
              <p className="mt-3 text-base md:text-lg opacity-80 max-w-sm">
                {current.tagline}
              </p>
            </div>

            <ul className="relative mt-8 grid grid-cols-1 gap-2.5">
              {current.items.map((it, i) => (
                <li
                  key={it}
                  className="flex items-center justify-between gap-3 py-2.5 border-b border-current/20"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg md:text-xl">{it}</span>
                  </span>
                  <span className="opacity-60">↗</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-7 relative rounded-3xl overflow-hidden min-h-[420px] group">
            <img
              src={current.img}
              alt={current.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/50 via-ink/10 to-transparent" />
            <div className="absolute top-5 left-5 flex gap-2">
              <span className="tag bg-bone">Live Catalog</span>
              <span className="tag bg-lime border-lime">MOQ 25+</span>
            </div>
            <div className="absolute bottom-5 right-5 bg-bone rounded-full pl-5 pr-2 py-2 flex items-center gap-3 sticker">
              <span className="font-mono text-xs uppercase tracking-widest">Request Samples</span>
              <span className="size-8 bg-ink text-bone rounded-full flex items-center justify-center text-xs">→</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
