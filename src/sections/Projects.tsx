import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Pages } from "../shared";
import ProjectModal from "./ProjectModal";
import {
  personalProjects,
  type PersonalProject,
} from "../data/personalProjects";
import EvoGym from "../assets/EvoGym.webp";
import Netflix from "../assets/Netflix.webp";
import Portfolio from "../assets/Portfolio.webp";
import RNMovie from "../assets/RNMovie.webp";
import News from "../assets/NewsApp.webp";
import Food from "../assets/FoodRecipe.webp";
import PleasureDomes from "../assets/pleasuredomes.webp";
import PleasureDome from "../assets/pleasuredome.webp";
import RabbitReader from "../assets/rabbit-reader.webp";

type Project = {
  title: string;
  description: string;
  techs: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  role: string;
  nsfw?: boolean;
};

const featured: Project[] = [
  {
    title: "pleasuredome.ai",
    description:
      "Companion product to pleasuredomes.ai. A subscription platform built around AI Influencers, where fans follow individual AI creators, chat with them privately, and unlock exclusive posts and personalized content.",
    techs: ["AI/ML", "Subscriptions", "Conversational UI", "Persona Design"],
    image: PleasureDome,
    liveUrl: "https://www.pleasuredome.ai/",
    nsfw: true,
    year: "2024",
    role: "Fullstack Engineer",
  },
  {
    title: "pleasuredomes.ai",
    description:
      "A premium AI companion platform where users build, flirt with, and interact with AI characters. Character creation tools, public character discovery, chat, and a curated gallery across real-human, fictional, anime, and custom categories.",
    techs: ["AI/ML", "Character Creation", "Chat System", "User Interface"],
    image: PleasureDomes,
    liveUrl: "https://www.pleasuredomes.ai/",
    nsfw: true,
    year: "2024",
    role: "Fullstack Engineer",
  },
  {
    title: "Rabbit Reader",
    description:
      "An AI-powered teaching assistant by Urvin.AI that answers student questions on assigned reading material and guides them through assignments by linking concepts across the text. Includes secure PDF viewing, text and graphics extraction, custom glossaries, and efficient n-gram processing.",
    techs: ["AI/ML", "PDF Processing", "Document Management", "Secure Access"],
    image: RabbitReader,
    year: "2025",
    role: "Frontend Engineer",
  },
];

const archive: Project[] = [
  {
    title: "EvoGym",
    description:
      "Modern fitness gym website with responsive design, interactive animations, and an optimized user experience.",
    techs: ["React.js", "TypeScript", "Tailwind"],
    image: EvoGym,
    liveUrl: "https://evo-fitness-gym.netlify.app/",
    githubUrl: "https://github.com/khant21699/EvoGym-Ts-React",
    year: "2024",
    role: "Build & Design",
  },
  {
    title: "Personal Portfolio",
    description:
      "A responsive portfolio showcasing projects and skills with modern design and smooth animations.",
    techs: ["React.js", "TypeScript", "Tailwind"],
    image: Portfolio,
    githubUrl: "https://github.com/khant21699/Ts-Portfolio",
    year: "2024",
    role: "Build & Design",
  },
  {
    title: "Netflix Clone",
    description:
      "A Netflix replica with movie browsing, search, and responsive design powered by the TMDB API.",
    techs: ["React.js", "Redux", "TMDB API"],
    image: Netflix,
    liveUrl: "https://movie-nefflix-cline-app.netlify.app/",
    githubUrl: "https://github.com/khant21699/netflixClone",
    year: "2023",
    role: "Build",
  },
  {
    title: "Movie Mobile App",
    description:
      "A React Native mobile application for browsing movies with native styling and smooth performance.",
    techs: ["React Native", "TMDB API", "Nativewind"],
    image: RNMovie,
    githubUrl: "https://github.com/khant21699/ReactNative-MovieApp",
    year: "2023",
    role: "Build",
  },
  {
    title: "Food Recipes App",
    description:
      "A recipe discovery app with search, detailed recipes, and responsive design.",
    techs: ["Next.js", "Tailwind", "themealdb API"],
    image: Food,
    liveUrl: "https://food-recipes-nextjs-sux3.vercel.app/",
    githubUrl: "https://github.com/khant21699/food-recipes-nextjs",
    year: "2023",
    role: "Build",
  },
  {
    title: "News App",
    description:
      "Real-time news application with category filtering, search, and a modern responsive interface.",
    techs: ["Next.js", "TypeScript", "Tailwind", "MediaStack"],
    image: News,
    liveUrl: "https://live-news-next-app.vercel.app/",
    githubUrl: "https://github.com/khant21699/NewsApp-Next",
    year: "2023",
    role: "Build",
  },
];

const [spotlight, ...otherPersonal] = personalProjects;

const rise = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8%" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
};

export default function Projects() {
  const [showOlder, setShowOlder] = useState(false);
  return (
    <section id={Pages.Works} className="column py-28">
      <h2 className="heading">A few things I've shipped.</h2>

      <div
        data-uses="interface api database ai"
        data-name={spotlight.title}
        data-note="Uses all four layers"
        className="pb-28"
      >
        <GroupLabel>Featured · Personal project</GroupLabel>
        <ProjectBlock project={spotlight} large />
      </div>

      <div className="pb-28">
        <GroupLabel>Professional work</GroupLabel>
        <div
          data-uses="interface api database"
          data-name="pleasuredome.ai and pleasuredomes.ai"
          data-note="My part: interface, API and database"
          className="grid gap-x-5 gap-y-12 sm:grid-cols-2"
        >
          {featured
            .filter((p) => p.nsfw)
            .map((p) => (
              <motion.article key={p.title} {...rise} className="space-y-5">
                <WorkCover project={p} />
                <ProjectText project={p} />
              </motion.article>
            ))}
        </div>
        {featured
          .filter((p) => !p.nsfw)
          .map((p) => (
            <motion.article
              key={p.title}
              {...rise}
              data-uses="interface"
              data-name={p.title}
              data-note="My part: the interface"
              className="mt-16 space-y-5"
            >
              <WorkCover project={p} />
              <ProjectText project={p} />
            </motion.article>
          ))}
      </div>

      <div className="space-y-16 pb-28">
        <GroupLabel>Personal projects</GroupLabel>
        {otherPersonal.map((p) => (
          <ProjectBlock key={p.title} project={p} />
        ))}
      </div>

      <div data-uses="interface" data-name="Archive" data-note="Interface work">
        <GroupLabel>Archive</GroupLabel>
        <ul className="divide-y divide-ink/20 border-y border-ink/20">
          {(showOlder ? archive : archive.slice(0, 3)).map((p) => (
            <ArchiveRow key={p.title} project={p} />
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setShowOlder((v) => !v)}
          aria-expanded={showOlder}
          className="btn mt-6"
        >
          {showOlder ? "Hide older work" : `Show older work (${archive.length - 3})`}
        </button>
      </div>
    </section>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-8 border-t-2 border-ink pt-3 text-lg font-semibold">
      {children}
    </h3>
  );
}

function ProjectText({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div className="space-y-3">
      <h4
        className={`font-display font-bold leading-none tracking-[-0.02em] ${
          large ? "text-5xl" : "text-3xl"
        }`}
      >
        {project.title}
      </h4>
      <p className="max-w-[65ch] leading-relaxed text-ink/80">
        {project.description}
      </p>
      <ul className="flex flex-wrap gap-2">
        {project.techs.map((t) => (
          <li key={t} className="border border-ink/25 bg-surface px-2.5 py-1 text-sm">
            {t}
          </li>
        ))}
      </ul>
      <p className="text-sm text-ink/70">Role: {project.role}</p>
    </div>
  );
}

/** A personal project: cover and button both open the details overlay. */
function ProjectBlock({ project, large }: { project: PersonalProject; large?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      {...rise}
      data-uses={large ? undefined : "interface api database"}
      data-name={project.title}
      data-note="Interface, API and database"
      className="space-y-5"
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View details of ${project.title}`}
        className={coverClass}
      >
        <img
          src={project.image}
          alt=""
          loading={large ? undefined : "lazy"}
          decoding="async"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </button>
      <ProjectText project={project} large={large} />
      <button type="button" onClick={() => setOpen(true)} className="btn btn-primary">
        View details →
      </button>
      {open && <ProjectModal project={project} onClose={() => setOpen(false)} />}
    </motion.article>
  );
}

function WorkCover({ project }: { project: Project }) {
  const [revealed, setRevealed] = useState(false);
  const hidden = project.nsfw && !revealed;
  const image = (
    <img
      src={project.image}
      alt={hidden ? "" : project.title}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full transition-[filter,transform] duration-500 ${
        hidden ? "scale-110 blur-2xl" : project.liveUrl ? "group-hover:scale-[1.02]" : ""
      }`}
    />
  );

  if (hidden) {
    return (
      <button type="button" onClick={() => setRevealed(true)} className={coverClass}>
        {image}
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 px-4 text-center text-white">
          <span className="font-display text-xl font-bold">Blurred: NSFW product</span>
          <span className="border border-white/70 px-3 py-2 text-sm font-semibold">
            Click to view {project.title}
          </span>
        </span>
      </button>
    );
  }

  if (!project.liveUrl) {
    return <div className={coverClass}>{image}</div>;
  }

  return (
    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={coverClass}>
      {image}
      <span className="absolute bottom-3 right-3 bg-ink px-3 py-1.5 text-sm font-semibold text-paper">
        Visit ↗
      </span>
    </a>
  );
}

const coverClass = "group relative block w-full overflow-hidden border border-ink bg-surface";

function ArchiveRow({ project }: { project: Project }) {
  return (
    <li>
      <a
        href={project.liveUrl ?? project.githubUrl ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-baseline justify-between gap-4 py-5"
      >
        <span>
          <span className="block font-display text-2xl font-bold group-hover:text-ember">
            {project.title}
          </span>
          <span className="text-sm text-ink/70">{project.techs.join(" · ")}</span>
        </span>
        <span className="shrink-0 text-sm font-semibold">
          {project.liveUrl ? "Visit ↗" : "Source ↗"}
        </span>
      </a>
    </li>
  );
}
