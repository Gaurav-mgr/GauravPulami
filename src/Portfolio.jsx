import "./lib/gsap"; // registers the GSAP plugins; keep this first
import { useRef, useState } from "react";
import { useSmoothScroll } from "./lib/scroll";
import { usePageAnimations } from "./hooks/usePageAnimations";
import { GlobalStyles } from "./styles/GlobalStyles";
import { CustomCursor } from "./components/effects/CustomCursor";
import { Loader } from "./components/layout/Loader";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./sections/Hero/Hero";
import { Marquee } from "./sections/Marquee/Marquee";
import { AboutSkills } from "./sections/AboutSkills/AboutSkills";
import { Projects } from "./sections/Projects/Projects";
import { Designs } from "./sections/Designs/Designs";
import { Experience } from "./sections/Experience/Experience";
import { Contact } from "./sections/Contact/Contact";
import { Footer } from "./components/layout/Footer";

export default function Portfolio() {
  const rootRef = useRef(null);
  const [active, setActive] = useState("");

  useSmoothScroll();
  usePageAnimations(rootRef, setActive);

  return (
    <div
      ref={rootRef}
      className="gp-root relative min-h-screen bg-[var(--bg)] font-sans text-[color:var(--fg)] antialiased selection:bg-[#EAAA00] selection:text-[#3A0F34]"
    >
      <GlobalStyles />

      <CustomCursor />
      <Loader />
      <Navbar active={active} />

      <main className="mainsection relative z-10">
        <Hero />
        <div className="overlap relative z-20">
          <Projects />
          <Designs />
          <AboutSkills />
          <Marquee />
          <Experience />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}
