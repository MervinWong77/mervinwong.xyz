import { selectedWork } from "../content/site"
import { prose, projectTitle, section, sectionTitle, support } from "./ui"

export function SelectedWork() {
  if (selectedWork.length === 0) return null

  return (
    <section id="work" className={section} aria-labelledby="work-heading">
      <h2 id="work-heading" className={sectionTitle}>
        Selected work
      </h2>
      <div data-keep-clear className="mt-8 border-t border-stone-200">
        {selectedWork.map((project) => (
          <article
            key={project.id}
            className="grid gap-2 border-b border-stone-200 py-6 md:grid-cols-12 md:items-baseline md:gap-10 md:py-7"
          >
            <h3 className={`${projectTitle} md:col-span-5`}>{project.name}</h3>
            <div className="md:col-span-7">
              <p className={support}>{project.context}</p>
              {project.summary ? (
                <p className={`${prose} mt-3`}>{project.summary}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
