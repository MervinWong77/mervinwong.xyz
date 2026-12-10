import Image from "next/image"
import { interests } from "../content/site"
import { projectTitle, section, sectionTitle, support } from "./ui"

export function ThingsInto() {
  const [lead, ...rest] = interests

  return (
    <section id="interests" className={section} aria-labelledby="things-heading">
      <h2 id="things-heading" className={sectionTitle}>
        Things I&apos;m into
      </h2>
      <div className="mt-8">
        <article
          data-keep-clear
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
        >
          <Image
            src={lead.illustration}
            alt=""
            width={160}
            height={160}
            className="size-20 shrink-0 object-contain sm:size-24"
          />
          <div className="max-w-xl">
            <h3 className={projectTitle}>{lead.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-stone-700">
              {lead.description}
            </p>
          </div>
        </article>
        <div className="mt-8 grid gap-x-14 gap-y-8 border-t border-stone-200 pt-8 sm:grid-cols-2">
          {rest.map((item) => (
            <article
              key={item.title}
              data-keep-clear
              className="flex gap-4"
            >
              <Image
                src={item.illustration}
                alt=""
                width={96}
                height={96}
                className="mt-0.5 size-12 shrink-0 object-contain"
              />
              <div>
                <h3 className={projectTitle}>{item.title}</h3>
                <p className={`${support} mt-2`}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
