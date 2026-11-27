import { Pages } from "../shared";

export default function Contact() {
  return (
    <section id={Pages.Contact} data-uses="" className="column flex min-h-[100svh] flex-col justify-center py-28">
      <h2 className="heading">Let's build something.</h2>
      <p className="max-w-[52ch] text-lg leading-relaxed">
        Currently available for freelance work and full-time opportunities. Tell
        me about the idea and we can take it from there.
      </p>
      <p className="mt-3 text-ink/70">Replies within 24 hours · Open for new work</p>

      <dl className="mt-12 divide-y divide-ink/20 border-y border-ink/20">
        <ContactRow label="Email" value="khantdev21@gmail.com" href="mailto:khantdev21@gmail.com" />
        <ContactRow label="Location" value="Bangkok, Thailand · Remote worldwide" />
        <ContactRow label="GitHub" value="khant21699" href="https://github.com/khant21699" />
        <ContactRow label="LinkedIn" value="khantdev" href="https://www.linkedin.com/in/khantdev" />
      </dl>

      <div className="mt-12 flex flex-wrap justify-between gap-3 text-sm text-ink/70">
        <span>© {new Date().getFullYear()} Khant. Built with React, Three.js & TypeScript.</span>
        <span className="font-semibold text-ink">Keep scrolling to start again ↓</span>
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-4 sm:items-baseline">
      <dt className="font-semibold">{label}</dt>
      <dd className="break-words font-display text-xl font-bold sm:col-span-3 sm:text-2xl">
        {href ? (
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="hover:text-ember"
          >
            {value} ↗
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
