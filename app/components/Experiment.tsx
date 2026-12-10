import Image from "next/image"
import Link from "next/link"
import { experiment } from "../content/site"
import { btnPrimary, prose, projectTitle, section, sectionTitle } from "./ui"

export function Experiment() {
  return (
    <section
      id={experiment.id}
      className={section}
      aria-labelledby="experiment-heading"
    >
      <h2 id="experiment-heading" className={sectionTitle}>
        {experiment.label}
      </h2>
      <article
        data-keep-clear
        className="mt-8 grid gap-6 border-t border-stone-200 pt-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10"
      >
        <Image
          src="/downloads/copycat/brand/app-icon-512.png"
          alt=""
          width={512}
          height={512}
          className="size-16 shrink-0 rounded-2xl"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className={projectTitle}>CopyCat</h3>
            <p className="text-sm font-semibold tracking-wide text-stone-600">
              {experiment.status}
            </p>
          </div>
          <div className={`${prose} mt-3 max-w-none space-y-4`}>
            {experiment.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <Link href={experiment.href} className={`${btnPrimary} shrink-0 self-start md:self-center`}>
          {experiment.linkLabel}
        </Link>
      </article>
    </section>
  )
}
