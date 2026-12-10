import { howIWork } from "../content/site"
import { display, prose, section, sectionTitle, support } from "./ui"

export function HowIWork() {
  return (
    <section
      id={howIWork.id}
      className={section}
      aria-labelledby="how-i-work-heading"
    >
      <h2 id="how-i-work-heading" className={sectionTitle}>
        {howIWork.label}
      </h2>
      <p data-keep-clear className={`${prose} mt-6 max-w-xl text-stone-700`}>
        {howIWork.intro}
      </p>
      <div
        data-keep-clear
        className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-3"
      >
        {howIWork.skills.map((skill) => (
          <article key={skill.title} className="flex flex-col">
            <h3
              className={`${display} border-b border-stone-400 bg-[#fff6f1] px-3 py-3 text-[1.15rem] font-medium leading-tight tracking-[-0.02em] text-stone-950 sm:px-4 sm:text-[1.35rem]`}
            >
              {skill.title}
            </h3>
            <p className={`${support} px-3 pt-3 sm:px-4`}>{skill.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
