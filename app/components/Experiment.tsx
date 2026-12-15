import Image from "next/image"
import Link from "next/link"
import { experiment } from "../content/site"
import { btnPrimary, display, frame, prose, section, sectionTitle } from "./ui"

export function Experiment() {
  return (
    <section
      id={experiment.id}
      className={section}
      aria-labelledby="experiment-heading"
    >
      <div className={frame}>
        <h2 id="experiment-heading" className={sectionTitle}>
          {experiment.label}
        </h2>
        <article data-keep-clear className="mt-8 border-t border-line pt-8">
          <div className="flex items-center gap-4">
            <Image
              src="/downloads/copycat/brand/app-icon-512.png"
              alt=""
              width={512}
              height={512}
              className="size-16 rounded-[22%] md:size-20"
            />
            <div>
              <p className="text-sm font-medium text-accent">{experiment.status}</p>
              <h3
                className={`${display} text-[2.15rem] font-medium leading-[1.05] tracking-[-0.03em] text-foreground md:text-[2.6rem]`}
              >
                CopyCat
              </h3>
            </div>
          </div>
          <div className={`${prose} mt-6 max-w-[68ch] space-y-4`}>
            {experiment.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link href={experiment.href} className={`${btnPrimary} mt-8`}>
            {experiment.linkLabel}
          </Link>
        </article>
      </div>
    </section>
  )
}
