import { experience } from "../content/site"
import { frame, prose, projectTitle, section, sectionTitle, support } from "./ui"

export function Experience() {
  if (experience.length === 0) return null

  return (
    <section
      id="experience"
      className={section}
      aria-labelledby="experience-heading"
    >
      <div className={frame}>
        <h2 id="experience-heading" className={sectionTitle}>
          Experience
        </h2>
        <div data-keep-clear className="mt-8 border-t border-line">
        {experience.map((role) => (
          <article
            key={role.id}
            className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-10 md:py-7"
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
      </div>
    </section>
  )
}
