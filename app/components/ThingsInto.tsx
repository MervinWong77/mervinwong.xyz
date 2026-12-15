import Image from "next/image"
import { interests } from "../content/site"
import { display, frame, section, sectionTitle, support } from "./ui"

export function ThingsInto() {
  return (
    <section id="interests" className={section} aria-labelledby="things-heading">
      <div className={frame}>
        <h2 id="things-heading" className={sectionTitle}>
          Things I&apos;m into
        </h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 border-t border-line pt-8 sm:grid-cols-2">
          {interests.map((item, index) => (
            <article
              key={item.title}
              data-keep-clear
              className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-4"
            >
              <div className={index === 0 ? "w-fit rounded-2xl bg-beige p-2" : "p-2"}>
                <Image
                  src={item.illustration}
                  alt=""
                  width={96}
                  height={96}
                  className="size-14 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3
                  className={`${display} text-[1.45rem] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[1.7rem]`}
                >
                  {item.title}
                </h3>
                <p className={`${support} mt-2`}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
