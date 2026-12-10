import { experience } from "../content/site"
import { prose, projectTitle, section, sectionTitle, support } from "./ui"

export function Experience() {
  if (experience.length === 0) return null

  return (
    <section
      id="experience"
      className={section}
      aria-labelledby="experience-heading"
    >
      <h2 id="experience-heading" className={sectionTitle}>
        Experience
      </h2>
      <div data-keep-clear className="mt-8 border-t border-stone-200">
        {experience.map((role) => (
          <article
            key={role.id}
            className="grid gap-2 border-b border-stone-200 py-6 md:grid-cols-12 md:gap-10 md:py-7"
          >
            <h3 className={`${projectTitle} md:col-span-5`}>{role.title}</h3>
            <div className="md:col-span-7">
              <p className={`${support} font-medium`}>
                {role.organisation}
                <span aria-hidden> · </span>
                {role.dates}
              </p>
              <p className={`${prose} mt-3`}>{role.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
