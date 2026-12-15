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
          </div>
          <div data-keep-clear className={`${prose} space-y-5`}>
            <p>
              I work across project management, business operations, client
              management and digital solutions.
            </p>
            <p>
              I bring the right people together, get clear on the business
              need, and keep the work moving until it is done.
            </p>
            <p>
              Good work is more than closing tasks. It is seeing the whole
              picture, moving people forward, and turning an idea into
              something that holds up.
            </p>
          </div>
        </div>
        <p
          data-keep-clear
          className={`${display} mt-8 flex items-baseline justify-between gap-x-6 pb-1 text-[clamp(1.2rem,4.4vw,2.6rem)] font-medium italic leading-none tracking-[-0.03em] whitespace-nowrap text-foreground`}
        >
          <span>Always curious.</span>
          <span className="text-accent">Keep exploring.</span>
        </p>
      </div>
    </section>
  )
}
