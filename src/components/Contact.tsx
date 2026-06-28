import { useState } from "react";

const SERVICE_OPTIONS = [
  "Custom Tees",
  "Hoodies",
  "Polos",
  "Sweatshirts",
  "Jackets",
  "Embroidery",
  "DTF Print",
  "DTG Print",
  "Screen Print",
  "White Label",
  "Welcome Kits",
  "Bulk Order",
];

type FormState = {
  name: string;
  brand: string;
  email: string;
  phone: string;
  brief: string;
  services: string[];
};

const initialForm: FormState = {
  name: "",
  brand: "",
  email: "",
  phone: "",
  brief: "",
  services: [],
};

const RECIPIENT = "xavitimes1@gmail.com";
const RECIPIENT_PHONE = "8088703557";

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [mailError, setMailError] = useState(false);

  const update = (k: keyof FormState, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggleService = (s: string) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter((x) => x !== s)
        : [...f.services, s],
    }));

  const buildMailto = (): { href: string; subject: string; body: string } => {
    const subject = `New Quote Request from ${form.name || "Website Visitor"} — ADOX`;
    const services =
      form.services.length > 0 ? form.services.join(", ") : "Not specified";

    const body =
      `Hello ADOX Team,` +
      `\n\nI'd like to request a quote. Here are my details:` +
      `\n\n————————————————————————` +
      `\nNAME       : ${form.name || "—"}
BRAND      : ${form.brand || "—"}
EMAIL      : ${form.email || "—"}
PHONE      : ${form.phone || "—"}` +
      `\n\nSERVICES   : ${services}` +
      `\n\nPROJECT BRIEF:` +
      `\n${form.brief || "—"}
` +
      `\n————————————————————————` +
      `\n\nSubmitted via adox.in on ${new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      })}` +
      `\n\nThanks!`;

    const href =
      `mailto:${RECIPIENT}?` +
      `subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    return { href, subject, body };
  };

  const copyFallback = async () => {
    const { body } = buildMailto();
    try {
      await navigator.clipboard.writeText(body);
      setMailError(false);
      alert("Brief copied to clipboard! Paste it into your email to " + RECIPIENT);
    } catch {
      // ignore
    }
  };

  const buildGmailUrl = () => {
    const { subject, body } = buildMailto();
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: RECIPIENT,
      su: subject,
      body,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const buildOutlookUrl = () => {
    const { subject, body } = buildMailto();
    const params = new URLSearchParams({
      to: RECIPIENT,
      subject,
      body,
    });
    return `https://outlook.live.com/mail/0/deeplink/compose?${params.toString()}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.brief) {
      alert("Please fill in your name, email, and a brief description.");
      return;
    }
    setSubmitted(true);
    setMailError(false);
  };

  const reset = () => {
    setSubmitted(false);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="bg-bone py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="flex md:flex-col items-baseline md:items-start gap-3">
              <span className="font-mono text-xs text-mute">[ 10 ]</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Let's Build Together</span>
              <span className="hidden md:block w-12 h-px bg-ink/30 mt-2" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-bold text-5xl md:text-7xl lg:text-[8rem] leading-[0.88] tracking-[-0.03em] max-w-5xl">
              Start your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">drop.</span>
                <span className="absolute inset-x-0 bottom-2 h-4 bg-lime -z-0" />
              </span>
              <br />
              Wear the{" "}
              <span className="italic text-ember font-medium">result.</span>
            </h2>
            <p className="mt-8 text-base md:text-lg text-ink/75 max-w-2xl">
              Whether you're a startup, school, creator, corporate, or retailer —
              we'll deliver apparel solutions that reflect your brand's identity.
              Let's get the first sample moving this week.
            </p>
          </div>
        </div>

        {/* Form + info */}
        <div className="mt-16 grid grid-cols-12 gap-4 md:gap-6">
          {/* form */}
          <form
            onSubmit={handleSubmit}
            className="col-span-12 lg:col-span-7 rounded-3xl bg-ink text-bone p-7 md:p-10 noise relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="tag bg-lime text-ink border-lime">Request a Quote</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
                  Reply in &lt; 24h
                </span>
              </div>

              {!submitted ? (
                <>
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field
                      label="Name *"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(v) => update("name", v)}
                      required
                    />
                    <Field
                      label="Brand / Company"
                      placeholder="ADOX Inc."
                      value={form.brand}
                      onChange={(v) => update("brand", v)}
                    />
                    <Field
                      label="Email *"
                      placeholder="you@brand.com"
                      type="email"
                      value={form.email}
                      onChange={(v) => update("email", v)}
                      required
                    />
                    <Field
                      label="Phone"
                      placeholder="+91 ..."
                      type="tel"
                      value={form.phone}
                      onChange={(v) => update("phone", v)}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60 block mb-2">
                      What do you need? <span className="normal-case opacity-70">(pick any)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((c) => (
                        <Chip
                          key={c}
                          label={c}
                          active={form.services.includes(c)}
                          onClick={() => toggleService(c)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60 block mb-2">
                      Project Brief *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.brief}
                      onChange={(e) => update("brief", e.target.value)}
                      placeholder="Quantity, deadline, colors, prints/embroidery, reference styles…"
                      className="w-full bg-transparent border border-bone/20 rounded-2xl px-4 py-3 text-bone placeholder:text-bone/40 focus:outline-none focus:border-lime resize-none"
                    />
                  </div>

                  <div className="mt-7 flex flex-col md:flex-row md:items-center gap-3">
                    <button
                      type="submit"
                      className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-lime text-ink font-semibold px-7 py-4 rounded-full hover:bg-bone transition group"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M3 12L21 4l-5 18-4-8-9-2Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Send Quote Request
                      <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </button>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/50 text-center md:text-left">
                      Opens your email app to send to {RECIPIENT}
                    </span>
                  </div>
                </>
              ) : (
                <div className="mt-12 py-8">
                  <div className="size-16 mx-auto rounded-full bg-lime text-ink flex items-center justify-center mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12l5 5L20 7"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-3xl md:text-4xl text-center">
                    Almost there — choose how to send.
                  </h3>
                  <p className="mt-3 text-bone/70 max-w-lg mx-auto text-center">
                    Your brief is ready. Pick your email app below and hit{" "}
                    <span className="text-lime font-semibold">Send</span> to deliver it to{" "}
                    <span className="text-lime">{RECIPIENT}</span>.
                  </p>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 max-w-2xl mx-auto">
                    <a
                      href={buildGmailUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 bg-bone text-ink p-5 rounded-2xl hover:bg-lime transition group"
                    >
                      <span className="size-10 rounded-full bg-ember text-bone flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                        G
                      </span>
                      <span className="font-display font-semibold text-lg">Gmail</span>
                      <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
                        Open in browser
                      </span>
                    </a>
                    <a
                      href={buildOutlookUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 bg-bone text-ink p-5 rounded-2xl hover:bg-lime transition group"
                    >
                      <span className="size-10 rounded-full bg-ink text-lime flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                        O
                      </span>
                      <span className="font-display font-semibold text-lg">Outlook</span>
                      <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
                        Open in browser
                      </span>
                    </a>
                    <a
                      href={buildMailto().href}
                      className="flex flex-col items-center gap-2 bg-bone text-ink p-5 rounded-2xl hover:bg-lime transition group"
                    >
                      <span className="size-10 rounded-full bg-lime text-ink flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path d="M3 6l9 7 9-7M3 6v12h18V6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="font-display font-semibold text-lg">Mail App</span>
                      <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
                        Default client
                      </span>
                    </a>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      type="button"
                      onClick={copyFallback}
                      className="inline-flex items-center justify-center gap-2 border border-bone/20 text-bone font-medium px-6 py-3 rounded-full hover:border-lime hover:text-lime transition"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
                        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      Copy Brief to Clipboard
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 border border-bone/20 text-bone font-medium px-6 py-3 rounded-full hover:border-lime hover:text-lime transition"
                    >
                      Send Another
                    </button>
                  </div>

                  {mailError && (
                    <p className="mt-4 text-ember text-sm text-center">
                      If your email app didn't open, use the "Copy Brief" button above.
                    </p>
                  )}

                  <div className="mt-8 p-4 rounded-2xl border border-bone/15 bg-ink-2/40 text-bone/70 text-sm">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">Direct line:</span>
                    <a href={`tel:+91${RECIPIENT_PHONE}`} className="block font-display text-xl mt-1 hover:text-lime transition">
                      +91 80887 03557
                    </a>
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* info */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 md:gap-6">
            <a
              href={`tel:+91${RECIPIENT_PHONE}`}
              className="rounded-3xl bg-lime p-7 md:p-9 border border-ink/10 hover:bg-ember hover:text-bone transition-colors group block"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">Call us</span>
              <div className="font-display font-bold text-3xl md:text-5xl mt-2 leading-none tracking-tight">
                80887 03557
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm font-mono uppercase tracking-widest">
                Mon–Sat · 10am–7pm IST
                <span className="ml-auto size-9 rounded-full bg-ink text-bone flex items-center justify-center group-hover:rotate-45 transition-transform">→</span>
              </div>
            </a>

            <a
              href={`mailto:${RECIPIENT}`}
              className="rounded-3xl bg-bone-2 border border-ink/10 p-7 md:p-9 hover:bg-ink hover:text-bone transition-colors group block"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">Email us</span>
              <div className="font-display font-bold text-2xl md:text-3xl mt-2 break-all leading-tight">
                {RECIPIENT}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm font-mono uppercase tracking-widest opacity-80">
                Briefs, samples, partnerships
                <span className="ml-auto size-9 rounded-full bg-ember text-bone flex items-center justify-center group-hover:rotate-45 transition-transform">→</span>
              </div>
            </a>

            <div className="rounded-3xl bg-bone border border-ink/15 p-7 md:p-8">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Studio</span>
                <span className="size-2 rounded-full bg-lime border border-ink" />
              </div>
              <p className="font-display text-xl leading-snug">
                Made in India — shipping nationwide & internationally on request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60 block mb-2">
        {label}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border border-bone/20 rounded-full px-5 py-3 text-bone placeholder:text-bone/40 focus:outline-none focus:border-lime"
      />
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-xs border transition ${
        active
          ? "bg-lime text-ink border-lime"
          : "bg-transparent text-bone border-bone/30 hover:border-lime hover:text-lime"
      }`}
    >
      {label}
    </button>
  );
}
