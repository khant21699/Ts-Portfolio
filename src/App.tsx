import "./App.css";
import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { Backdrop } from "./landing/Backdrop";
import { Loader } from "./landing/Loader";
import { useStackScene } from "./landing/useStackScene";
import { scrollToSection, useLenisScroll } from "./landing/useLenisScroll";
import { Pages } from "./shared";
import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "./landing/theme";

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
  const theme = useTheme();
  const other = theme === "dark" ? "light" : "dark";
  const cloneRef = useInertClone();

  // The 3D scene streams in on idle; hold the loading screen until then.
  const { Scene, status } = useStackScene();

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
    <div className="relative min-h-screen overflow-x-hidden text-ink">
      <Loader active={status === "loading"} />
      <Backdrop Scene={Scene} />

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 bg-gradient-to-b from-paper from-60% to-transparent px-5 pb-8 pt-3 sm:px-10">
        <span className="font-display text-xl font-extrabold">Khant</span>
        <div className="flex items-center gap-2">
        <nav aria-label="Sections" className="flex gap-1">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className="px-3 py-3 text-sm font-semibold hover:text-ember"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setTheme(other)}
          aria-label={`Switch to ${other} theme`}
          className="grid h-11 w-11 place-items-center border border-ink/40 bg-surface hover:border-ink"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        </div>
      </header>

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
