import { howIWork } from "../content/site"
import { prose, projectTitle, section, sectionTitle, support } from "./ui"

export function HowIWork() {
  return (
    <section
      id={howIWork.id}
      className={section}
      aria-labelledby="how-i-work-heading"
    >
      <div className="grid items-end gap-4 md:grid-cols-12 md:gap-10">
        <h2 id="how-i-work-heading" className={`${sectionTitle} md:col-span-5`}>
          {howIWork.label}
        </h2>
        <p data-keep-clear className={`${prose} text-stone-700 md:col-span-7`}>
          {howIWork.intro}
        </p>
      </div>
      <div
        data-keep-clear
        className="mt-8 grid gap-x-14 gap-y-8 border-t border-stone-200 pt-8 sm:grid-cols-2"
      >
        {howIWork.skills.map((skill) => (
          <article key={skill.title}>
            <h3 className={projectTitle}>{skill.title}</h3>
            <p className={`${support} mt-2`}>{skill.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
