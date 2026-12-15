import { howIWork } from "../content/site"
import { display, frame, section, sectionTitle, support } from "./ui"

export function HowIWork() {
  return (
    <section
      id={howIWork.id}
      className={`${section} bg-beige`}
      aria-labelledby="how-i-work-heading"
    >
      <div className={frame}>
        <h2 id="how-i-work-heading" className={sectionTitle}>
          {howIWork.label}
        </h2>
        <p data-keep-clear className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
          {howIWork.intro}
        </p>
        <ol data-keep-clear className="mt-8 border-t border-foreground/15">
          {howIWork.skills.map((skill, index) => (
            <li
              key={skill.title}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-b border-foreground/15 py-4 md:grid-cols-[3.5rem_minmax(13rem,21.25rem)_minmax(0,1fr)] md:items-baseline md:gap-x-6 md:gap-y-1"
            >
              <span
                className={`${display} text-lg tabular-nums text-accent md:text-xl`}
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3
                className={`${display} text-[1.2rem] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[1.4rem]`}
              >
                {skill.title}
              </h3>
              <p className={`${support} col-start-2 md:col-start-3`}>
                {skill.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
