import { caption, prose, section, sectionTitle } from "./ui"

export function About() {
  return (
    <section id="about" className={section} aria-labelledby="about-heading">
      <h2 id="about-heading" className={sectionTitle}>
        About
      </h2>
      <div
        data-keep-clear
        className={`${prose} mt-8 grid max-w-none gap-x-14 gap-y-6 md:grid-cols-2`}
      >
        <p>
          I’m endlessly curious about how we shape experiences online and in
          real life. You’ll usually find me somewhere between a good meal, a
          new city, a thriving plant, and whatever I fell into last week.
        </p>
        <p>
          My experience spans project management, business operations, client
          coordination and digital solutions. I enjoy connecting people,
          understanding challenges and finding practical ways to make things
          work better.
        </p>
      </div>
      <p data-keep-clear className={`${caption} mt-8 text-2xl md:text-[1.85rem]`}>
        Always curious. Still learning.
      </p>
    </section>
  )
}
