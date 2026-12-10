import { SiteNav } from "./SiteNav"
import { btnSecondary, display, positioning } from "./ui"

export function Hero() {
  return (
    <header className="pt-12 md:pt-16 lg:pt-20">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-stone-950"
      >
        Skip to about
      </a>
      <div data-keep-clear>
        <p className="animate-fade-up text-sm font-semibold tracking-wide text-stone-600 opacity-0 [animation-delay:80ms]">
          Hello, I&apos;m
        </p>
        <h1
          className={`${display} animate-fade-up mt-3 text-[3.4rem] font-medium leading-[0.94] tracking-[-0.035em] text-stone-950 opacity-0 [animation-delay:140ms] sm:text-7xl lg:text-[5.25rem]`}
        >
          Mervin Wong
        </h1>
        <p className="animate-fade-up mt-8 max-w-3xl text-xl leading-snug text-stone-800 opacity-0 [animation-delay:220ms] md:mt-10 md:text-[1.75rem]">
          I enjoy bringing people together, making complex things simpler and
          turning ideas into meaningful outcomes.
        </p>
        <p
          className={`${positioning} animate-fade-up mt-5 flex flex-col gap-1 opacity-0 [animation-delay:280ms] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1`}
        >
          <span>Project Management</span>
          <span aria-hidden className="hidden text-stone-400 sm:inline">
            ·
          </span>
          <span>Business Operations</span>
          <span aria-hidden className="hidden text-stone-400 sm:inline">
            ·
          </span>
          <span>Digital Solutions</span>
        </p>
      </div>
      <div
        data-keep-clear
        className="mt-7 flex flex-col items-start gap-4 border-t border-stone-200 pt-4 md:mt-8 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-5"
      >
        <div className="animate-fade-up min-w-0 opacity-0 [animation-delay:340ms]">
          <SiteNav />
        </div>
        <a
          href="https://wa.me/60164457335"
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnSecondary} animate-fade-up shrink-0 opacity-0 [animation-delay:400ms]`}
        >
          WhatsApp me
        </a>
      </div>
    </header>
  )
}
