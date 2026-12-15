import { selectedWork } from "../content/site"
import { display, frame, prose, projectTitle, sectionTitle, support } from "./ui"

function ContextLine({ context }: { context: string }) {
  const parts = context.split(" · ")

  return (
    <p className={`${support} mt-2 text-balance`}>
      {parts.map((part, index) => (
        <span key={part}>
          {index > 0 ? " " : null}
          <span className="whitespace-nowrap">
            {part}
            {index < parts.length - 1 ? " ·" : ""}
          </span>
        </span>
      ))}
    </p>
  )
}

function Paragraphs({ summary }: { summary: string }) {
  return summary.split("\n\n").map((paragraph, index) => (
    <p
      key={paragraph}
      className={index === 0 ? prose : `${support} max-w-[68ch]`}
    >
      {paragraph}
    </p>
  ))
}

export function SelectedWork() {
  if (selectedWork.length === 0) return null

  return (
    <section id="work" className="scroll-mt-8" aria-labelledby="work-heading">
      <div className={`${frame} pt-10 md:pt-12`}>
        <h2 id="work-heading" className={sectionTitle}>
          Selected work
        </h2>
      </div>

      <div className="mt-8 border-t border-line">
        {selectedWork.map((project, index) => {
          const number = String(index + 1).padStart(2, "0")

          return (
            <article key={project.id} className={index === 1 ? "bg-beige" : undefined}>
              <div className={`${frame} border-b border-line py-8 md:py-10`}>
                <div
                  data-keep-clear
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-4 md:grid-cols-[3.5rem_minmax(16rem,24rem)_minmax(0,1fr)] md:items-start md:gap-x-8"
                >
                  <span
                    className={`${display} text-lg tabular-nums text-accent md:pt-2 md:text-xl`}
                    aria-hidden
                  >
                    {number}
                  </span>
                  <div className="min-w-0">
                    <h3 className={index === 1 ? `${projectTitle} italic` : projectTitle}>
                      {project.name}
                    </h3>
                    <ContextLine context={project.context} />
                  </div>
                  <div className="col-start-2 max-w-[66ch] space-y-4 md:col-start-3">
                    <Paragraphs summary={project.summary} />
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
