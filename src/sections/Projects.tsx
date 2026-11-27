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
    role: "Frontend Engineer",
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
    role: "Frontend Engineer",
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

export default function Projects() {
  const [showOlder, setShowOlder] = useState(false);
  return (
    <section
      id={Pages.Works}
      className="relative px-5 sm:px-10 py-32 sm:py-44"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        className="font-display tracking-[-0.03em] leading-[0.92] text-[clamp(2.75rem,9vw,8rem)] text-[#ede5d0] relative z-20 mb-24 max-w-[16ch]"
      >
        A few things I've shipped.
      </motion.h2>

      <GroupLabel>Featured · Personal project</GroupLabel>
      <Spotlight project={spotlight} />

      <GroupLabel>Professional Work</GroupLabel>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-20 mb-32">
        {featured
          .filter((p) => p.nsfw)
          .map((p) => (
            <CompactProject key={p.title} project={p} />
          ))}
      </div>
      <div className="space-y-32 mb-32">
        {featured
          .filter((p) => !p.nsfw)
          .map((p) => (
            <FeaturedProject key={p.title} project={p} flip={false} />
          ))}
      </div>

      <GroupLabel>Personal Projects</GroupLabel>
      <div className="space-y-32 mb-32">
        {otherPersonal.map((p) => (
          <PersonalEntry key={p.title} project={p} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-2 md:col-start-1">
          <h3 className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75 sticky top-32">
            Archive
          </h3>
        </div>
        <div className="col-span-12 md:col-span-9 md:col-start-4 reading-surface">
          <ul className="divide-y divide-[#ede5d0]/15 border-y border-[#ede5d0]/15">
            {(showOlder ? archive : archive.slice(0, 3)).map((p) => (
              <ArchiveRow key={p.title} project={p} />
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setShowOlder((v) => !v)}
            aria-expanded={showOlder}
            className={`mt-6 ${actionClass}`}
          >
            {showOlder ? "Hide older work" : `Show older work (${archive.length - 3})`}
          </button>
        </div>
      </div>
    </section>
  );
}

const [spotlight, ...otherPersonal] = personalProjects;

const actionClass =
  "font-editorial text-xs uppercase tracking-[0.15em] border border-[#ede5d0]/30 px-4 py-2.5 hover:bg-[#ede5d0] hover:text-[#0a0a0e] transition-colors";

function Spotlight({ project }: { project: PersonalProject }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      className="mx-auto max-w-6xl mb-32 space-y-10"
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
          decoding="async"
          className={`${imageClass} aspect-video`}
        />
      </button>
      <div className="reading-surface grid md:grid-cols-2 gap-8 items-start">
        <h4 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-[-0.02em]">
          {project.title}
        </h4>
        <div className="space-y-6">
          <p className="font-body text-lg text-[#ede5d0]/85 leading-relaxed">
            {project.description}
          </p>
          <TechList techs={project.techs} />
          <button type="button" onClick={() => setOpen(true)} className={actionClass}>
            View details →
          </button>
        </div>
      </div>
      {open && (
        <ProjectModal project={project} onClose={() => setOpen(false)} />
      )}
    </motion.article>
  );
}

function TechList({ techs }: { techs: string[] }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75">
      {techs.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      className="space-y-8"
    >
      <WorkCover project={project} />
      <div className="reading-surface space-y-4">
        <h4 className="font-display text-2xl sm:text-3xl leading-[1.05] tracking-[-0.02em]">
          {project.title}
        </h4>
        <p className="font-body text-[#ede5d0]/75 leading-relaxed">
          {project.description}
        </p>
        <TechList techs={project.techs} />
        <div className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75">
          Role / {project.role}
        </div>
      </div>
    </motion.article>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-16">
      <h3 className="font-editorial text-xs uppercase tracking-[0.2em] text-[#ede5d0]/75">
        {children}
      </h3>
      <span className="h-px flex-1 bg-[#ede5d0]/15" />
    </div>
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
      className={`w-full h-auto transition-[filter,transform] duration-700 ${
        hidden ? "blur-2xl scale-110" : project.liveUrl ? "group-hover:scale-[1.02]" : ""
      }`}
    />
  );

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className={coverClass}
      >
        {image}
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#0a0a0e]/60">
          <span className="font-display text-xl sm:text-2xl">
            Blurred: NSFW product
          </span>
          <span className="font-editorial text-xs uppercase tracking-[0.15em] border border-[#ede5d0]/60 px-4 py-2.5">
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
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={coverClass}
    >
      {image}
      <span className="absolute bottom-4 right-4 font-editorial text-xs uppercase tracking-[0.2em] text-[#0a0a0e] bg-[#ede5d0]/80 px-3 py-1.5">
        Visit ↗
      </span>
    </a>
  );
}

function PersonalEntry({ project }: { project: PersonalProject }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <FeaturedProject
        project={project}
        flip={false}
        onDetails={() => setOpen(true)}
      />
      {open && (
        <ProjectModal project={project} onClose={() => setOpen(false)} />
      )}
    </>
  );
}

function FeaturedProject({
  project,
  flip,
  onDetails,
}: {
  project: Project;
  flip: boolean;
  onDetails?: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      className="grid grid-cols-12 gap-4 items-end"
    >
      <div
        className={`col-span-12 md:col-span-7 ${
          flip ? "md:col-start-6 md:order-2" : "md:col-start-1"
        }`}
      >
        {onDetails ? (
          <button
            type="button"
            onClick={onDetails}
            aria-label={`View details of ${project.title}`}
            className={coverClass}
          >
            <img
              src={project.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`${imageClass} aspect-video sm:grayscale sm:group-hover:grayscale-0`}
            />
          </button>
        ) : (
          <WorkCover project={project} />
        )}
      </div>

      <div
        className={`col-span-12 md:col-span-4 ${
          flip ? "md:col-start-2 md:order-1" : "md:col-start-9"
        } space-y-6 reading-surface`}
      >
        <h4 className="font-display text-3xl sm:text-4xl leading-[1.05] tracking-[-0.02em]">
          {project.title}
        </h4>
        <p className="font-body text-[#ede5d0]/75 leading-relaxed">
          {project.description}
        </p>
        <TechList techs={project.techs} />
        <div className="font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75">
          Role / {project.role}
        </div>
        {onDetails && (
          <button type="button" onClick={onDetails} className={actionClass}>
            View details →
          </button>
        )}
      </div>
    </motion.article>
  );
}

const coverClass =
  "group block w-full relative overflow-hidden bg-[#ede5d0]/5";
const imageClass =
  "w-full object-cover transition-[filter,transform] duration-700 group-hover:scale-[1.02]";

function ArchiveRow({ project }: { project: Project }) {
  const [hover, setHover] = useState(false);
  return (
    <li
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative group"
    >
      <a
        href={project.liveUrl ?? project.githubUrl ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="grid grid-cols-12 gap-4 items-baseline py-7"
      >
        <div className="col-span-7 sm:col-span-6">
          <div className="font-display text-2xl sm:text-3xl leading-tight tracking-[-0.02em]">
            {project.title}
          </div>
        </div>
        <div className="hidden sm:block col-span-4 font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75">
          {project.techs.join(" · ")}
        </div>
        <div className="col-span-5 sm:col-span-2 text-right font-editorial text-xs uppercase tracking-[0.15em] text-[#ede5d0]/75 group-hover:text-[#ede5d0] transition-colors">
          {project.liveUrl ? "Visit ↗" : project.githubUrl ? "Source ↗" : "//"}
        </div>
      </a>

      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.95 }}
        transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
        className="pointer-events-none hidden md:block absolute -top-12 right-0 w-64 aspect-[4/3] overflow-hidden border border-[#ede5d0]/20 z-10 bg-[#0a0a0e]"
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover grayscale"
        />
      </motion.div>
    </li>
  );
}
