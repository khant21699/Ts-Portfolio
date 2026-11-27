import { motion } from "framer-motion";
import { Pages } from "../shared";
import { stackGroups } from "../data/techStackData";

const education = [
  {
    degree: "BSc(Hons) in Computing",
    institution: "University of Gloucestershire",
    year: "2024",
  },
  {
    degree: "HND in Software Engineering",
    institution: "Pearson",
    year: "2023",
  },
  {
    degree: "META Frontend Developer Certificate",
    institution: "Coursera",
    year: "2023",
  },
];

const experience = [
  {
    role: "Senior Fullstack Developer",
    company: "Concepts Unlimited Project Management Services",
    period: "2024 Apr - 2026 Sep",
  },
  {
    role: "Junior Developer",
    company: "Akiya Research",
    period: "2022 Jan - 2024 Jan",
  },
];

export default function About() {
  return (
    <section
      id={Pages.AboutMe}
      className="relative px-5 sm:px-10 py-32 sm:py-44"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        className="font-display tracking-[-0.03em] leading-[0.92] text-[clamp(2.75rem,9vw,8rem)] text-[#ede5d0] relative z-20 mb-20 max-w-[18ch]"
      >
        Code as craft, design as care.
      </motion.h2>

      <div className="grid grid-cols-12 gap-x-4 gap-y-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className="col-span-12 md:col-span-5 md:col-start-2 self-start reading-surface space-y-6 font-display text-xl sm:text-2xl leading-[1.35] text-[#ede5d0]"
        >
          <p>
            I'm a Fullstack Developer from Myanmar, currently based in Bangkok,
            Thailand. I work on AI-powered products, from teaching assistants
            to support tools.
          </p>
          <p className="text-[#ede5d0]/80">
            I build the interface with React, Next.js or Vue.js, the API and
            database behind it, and take it through to deployment.
          </p>
          <p className="font-editorial not-italic text-sm uppercase tracking-[0.15em] text-[#ede5d0]/75 pt-4">
            "Make it work, make it right, make it fast."
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className="col-span-12 md:col-span-4 md:col-start-9 reading-surface"
        >
          <div className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75 mb-6">
            Tech Stack
          </div>
          <dl className="divide-y divide-[#ede5d0]/15 border-y border-[#ede5d0]/15">
            {stackGroups.map((g) => (
              <div key={g.group} className="py-4 space-y-1.5">
                <dt className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75">
                  {g.group}
                </dt>
                <dd className="font-display text-lg leading-snug">
                  {g.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <div className="grid grid-cols-12 gap-4 mt-32">
        <div className="col-span-12 md:col-span-5 md:col-start-2 self-start reading-surface">
          <div className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75 mb-8">
            Experience
          </div>
          <ul className="divide-y divide-[#ede5d0]/15 border-y border-[#ede5d0]/15">
            {experience.map((exp, i) => (
              <motion.li
                key={exp.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="py-6 flex justify-between items-baseline gap-6"
              >
                <div>
                  <div className="font-display text-xl sm:text-2xl leading-tight">
                    {exp.role}
                  </div>
                  <div className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 mt-2">
                    {exp.company}
                  </div>
                </div>
                <span className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 shrink-0">
                  {exp.period}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-5 md:col-start-8 self-start reading-surface">
          <div className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75 mb-8">
            Education
          </div>
          <ul className="divide-y divide-[#ede5d0]/15 border-y border-[#ede5d0]/15">
            {education.map((edu, i) => (
              <motion.li
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="py-6 flex justify-between items-baseline gap-6"
              >
                <div>
                  <div className="font-display text-xl sm:text-2xl leading-tight">
                    {edu.degree}
                  </div>
                  <div className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 mt-2">
                    {edu.institution}
                  </div>
                </div>
                <span className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 shrink-0">
                  {edu.year}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
