import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { PersonalProject } from "../data/personalProjects";

const label =
  "font-editorial text-[10px] uppercase tracking-[0.4em] text-[#ede5d0]/60";
const button =
  "font-editorial text-[10px] uppercase tracking-[0.3em] border border-[#ede5d0]/30 px-4 py-2.5 hover:bg-[#ede5d0] hover:text-[#0a0a0e] transition-colors";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: PersonalProject;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const count = project.shots.length;
  const shot = project.shots[active];
  const step = (by: number) => setActive((i) => (i + by + count) % count);

  // Layout effect so close() runs while the dialog is still in the DOM,
  // which lets the browser return focus to the button that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    dialog?.showModal();
    return () => {
      dialog?.close();
      root.style.overflow = previous;
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  // Portalled to <body>: the page renders its sections twice for the loop,
  // and the second copy is aria-hidden.
  return createPortal(
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label={project.title}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      className="m-0 p-0 w-full max-w-none h-[100dvh] max-h-none overflow-y-auto overscroll-contain bg-[#0a0a0e] text-[#ede5d0]"
    >
      <div className="sticky top-0 z-10 flex justify-between items-center gap-4 px-5 sm:px-10 py-4 bg-[#0a0a0e] border-b border-[#ede5d0]/15">
        <span className={label}>
          {project.year} / {project.role}
        </span>
        <button type="button" onClick={onClose} className={button}>
          Close ✕
        </button>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-10 py-10 sm:py-16 space-y-12">
        <header className="space-y-5">
          <h3 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-[-0.02em]">
            {project.title}
          </h3>
          <p className="font-body text-[#ede5d0]/75 leading-relaxed max-w-[62ch]">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={button}
              >
                Live demo ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={button}
              >
                Source ↗
              </a>
            )}
          </div>
        </header>

        <figure className="space-y-4">
          <img
            src={shot.src}
            alt={`${project.title}: ${shot.caption}`}
            decoding="async"
            className="w-full aspect-video object-contain bg-[#ede5d0]/5"
          />
          <figcaption className="flex justify-between items-center gap-4">
            <span className={label} aria-live="polite">
              {active + 1}/{count} — {shot.caption}
            </span>
            <span className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className={button}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className={button}
              >
                →
              </button>
            </span>
          </figcaption>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {project.shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={s.caption}
                aria-current={i === active}
                className={`border transition-opacity ${
                  i === active
                    ? "border-[#ede5d0]"
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <img
                  src={s.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-video object-cover"
                />
              </button>
            ))}
          </div>
        </figure>

        <div className="grid md:grid-cols-2 gap-12">
          <section className="space-y-5">
            <h4 className={label}>What it does</h4>
            <ul className="space-y-3 font-body text-[#ede5d0]/75 leading-relaxed">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden>—</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h4 className={label}>Tech stack</h4>
            <dl className="divide-y divide-[#ede5d0]/15 border-y border-[#ede5d0]/15">
              {project.stack.map((s) => (
                <div key={s.group} className="grid grid-cols-3 gap-4 py-4">
                  <dt className={label}>{s.group}</dt>
                  <dd className="col-span-2 font-body text-sm leading-relaxed">
                    {s.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {project.note && <p className={label}>{project.note}</p>}
      </div>
    </dialog>,
    document.body
  );
}
