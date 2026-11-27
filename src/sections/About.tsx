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
    <section id={Pages.AboutMe} data-uses="interface api database ai" data-name="My toolkit" data-note="Covers all four layers" className="column py-28">
      <h2 className="heading">Code as craft, design as care.</h2>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[60ch] space-y-4 text-lg leading-relaxed"
      >
        <p>
          I'm a Fullstack Developer from Myanmar, currently based in Bangkok,
          Thailand. I work on AI-powered products, from teaching assistants to
          support tools.
        </p>
        <p className="text-ink/80">
          I build the interface with React, Next.js or Vue.js, the API and
          database behind it, and take it through to deployment.
        </p>
        <p className="font-display text-xl font-semibold text-ember">
          “Make it work, make it right, make it fast.”
        </p>
      </motion.div>

      <h3 className={subheading}>Tech stack</h3>
      <dl className="divide-y divide-ink/20">
        {stackGroups.map((g) => (
          <div key={g.group} className="grid gap-1 py-3 sm:grid-cols-4">
            <dt className="font-semibold">{g.group}</dt>
            <dd className="text-ink/80 sm:col-span-3">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h3 className={subheading}>Experience</h3>
      <Timeline
        rows={experience.map((e) => ({ title: e.role, place: e.company, when: e.period }))}
      />

      <h3 className={subheading}>Education</h3>
      <Timeline
        rows={education.map((e) => ({ title: e.degree, place: e.institution, when: e.year }))}
      />
    </section>
  );
}

const subheading = "mb-2 mt-16 border-t-2 border-ink pt-3 text-lg font-semibold";

function Timeline({ rows }: { rows: { title: string; place: string; when: string }[] }) {
  return (
    <ul className="divide-y divide-ink/20">
      {rows.map((r) => (
        <li key={r.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
          <div>
            <div className="font-display text-xl font-bold">{r.title}</div>
            <div className="text-ink/70">{r.place}</div>
          </div>
          <span className="text-sm font-semibold">{r.when}</span>
        </li>
      ))}
    </ul>
  );
}
