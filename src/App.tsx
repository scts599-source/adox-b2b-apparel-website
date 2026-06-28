import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Offer from "./components/Offer";
import Printing from "./components/Printing";
import WhyUs from "./components/WhyUs";
import Industries from "./components/Industries";
import Process from "./components/Process";
import Solutions from "./components/Solutions";
import Future from "./components/Future";
import Commitment from "./components/Commitment";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const opts: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat("en-GB", opts).format(d) + " IST");
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-bone text-ink overflow-x-clip">
      {/* top status bar */}
      <div className="hidden md:flex w-full bg-ink text-bone text-[11px] font-mono uppercase tracking-[0.18em] px-6 py-2 items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-lime blink" />
          Bengaluru, India — Studio Open
        </span>
        <span className="hidden lg:block">
          Premium Custom Apparel · DTF · DTG · Embroidery · White Label
        </span>
        <span>{time}</span>
      </div>

      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Offer />
      <Printing />
      <WhyUs />
      <Industries />
      <Process />
      <Solutions />
      <Future />
      <Commitment />
      <Contact />
      <Footer />
    </div>
  );
}
