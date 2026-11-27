import { motion } from "framer-motion";
import { Pages } from "../shared";

const TITLE = "KHANT";
const ENTER = {
  initial: { y: "110%" },
  animate: { y: 0 },
};

export default function Hero() {
  return (
    <section
      id={Pages.Home}
      data-uses=""
      className="relative flex min-h-[100svh] flex-col justify-between gap-8 px-5 pb-16 pt-24 sm:px-10 lg:w-[60%] lg:justify-center lg:gap-10"
    >
      <h1
        aria-label="Khant"
        className="flex overflow-hidden font-display text-[26vw] font-extrabold leading-[0.9] tracking-[-0.04em] lg:text-[13vw]"
      >
        {TITLE.split("").map((c, i) => (
          <motion.span
            key={i}
            initial={ENTER.initial}
            animate={ENTER.animate}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            {c}
          </motion.span>
        ))}
      </h1>

      <div className="space-y-6">
        <p className="max-w-[28ch] [text-wrap:balance] font-display text-2xl font-semibold leading-tight sm:text-4xl">
          Fullstack developer building AI products end to end, from the database
          to the last interface detail.
        </p>
        <p className="text-ink/70">
          Previously <span className="font-semibold text-ink">Senior Fullstack Developer</span> at
          Concepts Unlimited · Bangkok, Thailand
        </p>
        <div className="flex flex-wrap gap-3">
          {[
            ["GitHub", "https://github.com/khant21699"],
            ["LinkedIn", "https://www.linkedin.com/in/khantdev"],
            ["Email", "mailto:khantdev21@gmail.com"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="btn"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
