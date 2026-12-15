import { display, frame, prose, section, sectionTitle } from "./ui"

export function About() {
  return (
    <section id="about" className={section} aria-labelledby="about-heading">
      <div className={frame}>
        <h2 id="about-heading" className={sectionTitle}>
          About
        </h2>
        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-2 lg:gap-x-16">
          <div data-keep-clear>
            <p
              className={`${display} text-pretty pb-1 text-[1.55rem] font-medium italic leading-[1.4] tracking-[-0.02em] text-foreground lg:text-[1.8rem]`}
            >
              I’m endlessly curious about how we shape experiences online and in
              real life. You’ll usually find me somewhere between a good meal, a
              new city, a thriving plant, and whatever I fell into last week.
            </p>
            <p
              className={`${display} mt-8 pb-2 text-[2.2rem] font-medium italic leading-[1.18] tracking-[-0.03em] text-foreground md:text-[2.75rem]`}
            >
              Always curious.
              <span className="mt-1 block text-accent">Keep exploring.</span>
            </p>
          </div>
          <div data-keep-clear className={`${prose} space-y-5`}>
            <p>
              I’m a versatile business professional with experience across
              project management, business operations, client management and
              digital solutions.
            </p>
            <p>
              I enjoy connecting people, understanding business needs and
              bringing different teams together to solve problems and make
              things happen. I’m naturally curious, adaptable and always eager
              to learn, with an interest in finding practical ways to improve
              how things work.
            </p>
            <p>
              For me, good work is about more than completing tasks. It’s about
              understanding the bigger picture, helping people move forward and
              turning ideas into meaningful outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
