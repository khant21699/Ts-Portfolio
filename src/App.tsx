import "./App.css";
import { useEffect, useRef } from "react";
import { MotionConfig, motion, useTransform } from "framer-motion";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { Scene } from "./landing/Scene";
import { Loader } from "./landing/Loader";
import { useTunnel } from "./landing/useTunnel";
import { scrollToSection, useLenisScroll } from "./landing/useLenisScroll";
import { Pages } from "./shared";
import { scrollProgress } from "./landing/scrollState";

const NAV = [
  { label: "Work", id: Pages.Works },
  { label: "About", id: Pages.AboutMe },
  { label: "Contact", id: Pages.Contact },
];

/**
 * The second copy only exists to make the loop seamless. Keep its controls out
 * of the tab order and drop its duplicate ids, while leaving clicks working.
 */
function useInertClone() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const clean = () => {
      root.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      root
        .querySelectorAll("a[href], button")
        .forEach((el) => el.setAttribute("tabindex", "-1"));
    };
    clean();
    const observer = new MutationObserver(clean);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return ref;
}

function App() {
  const halfRef = useRef<HTMLDivElement>(null);
  useLenisScroll(halfRef);
  const cloneRef = useInertClone();

  // The WebGL backdrop streams in on idle; hold the loading screen until then.
  const { Tunnel, status } = useTunnel();

  const pct = useTransform(scrollProgress, (p) =>
    String(Math.round(p * 100)).padStart(3, "0")
  );

  const sections = (
    <>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen text-[#ede5d0] bg-[#0a0a0e] overflow-x-hidden">
      <Loader active={status === "loading"} />
      <Scene tunnel={Tunnel} />

      <header className="fixed top-0 inset-x-0 z-30 flex justify-between items-center gap-4 px-5 sm:px-10 pt-3 pb-8 text-[#ede5d0] bg-gradient-to-b from-[#0a0a0e] from-60% to-transparent">
        <div className="flex items-center gap-3">
          <span className="font-display italic text-lg sm:text-xl">Khant</span>
          <span className="hidden sm:inline font-editorial text-xs uppercase tracking-[0.2em] opacity-70">
            Fullstack Developer
          </span>
        </div>
        <div className="flex items-center gap-6">
          <nav aria-label="Sections" className="flex gap-1">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="px-2 py-3 font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 hover:text-[#ede5d0] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <span className="hidden md:inline font-editorial text-xs uppercase tracking-[0.2em]">
            Bangkok, TH
          </span>
        </div>
      </header>

      <footer className="fixed bottom-0 inset-x-0 z-30 flex justify-end items-end px-5 sm:px-10 py-5 text-[#ede5d0] pointer-events-none">
        <motion.span className="font-editorial text-xs uppercase tracking-[0.2em] tabular-nums opacity-60">
          {pct}
        </motion.span>
      </footer>

      <main className="relative z-10">
        <div ref={halfRef}>{sections}</div>
        <div ref={cloneRef} aria-hidden>
          {sections}
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;
