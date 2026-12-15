import { CinematicLandscapeVideo } from "./CinematicLandscapeVideo"
import { SiteNav } from "./SiteNav"
import { btnSecondary, display, frame } from "./ui"

export function Hero() {
  return (
    <header className="flex flex-col pt-4 pb-6 sm:pt-6 lg:pt-8 lg:pb-10">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ivory focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
      >
        Skip to about
      </a>
      <div className={`${frame} flex flex-1 flex-col`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-3 sm:gap-x-5 sm:pb-4 lg:flex-nowrap lg:justify-between lg:gap-x-6">
          <SiteNav />
          <a
            href="https://wa.me/60164457335"
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnSecondary} ml-auto shrink-0 lg:ml-0`}
          >
            WhatsApp me
          </a>
        </div>

        <div className="mt-6 grid min-w-0 items-start gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-x-16">
          <div data-keep-clear className="@container min-w-0">
            <h1
              className={`${display} animate-fade-up pb-1 font-medium tracking-[-0.035em] text-foreground`}
            >
              <span className="block text-[1.35rem] italic leading-none tracking-[-0.02em] md:text-[1.65rem]">
                Hello, I&apos;m
              </span>
              <span className="mt-3 block whitespace-nowrap text-[clamp(2.35rem,12cqi,4.25rem)] leading-[1.05]">
                Mervin Wong
              </span>
            </h1>
            <div className="animate-fade-up mt-6 max-w-[34rem] [animation-delay:90ms] lg:mt-8">
              <p className="text-[1.2rem] leading-snug text-foreground md:text-[1.55rem]">
                I enjoy bringing people together, making complex things simpler
                and turning ideas into meaningful outcomes.
              </p>
              <ul className="mt-5 flex flex-col gap-1 border-t border-line pt-4 text-sm font-medium text-muted sm:flex-row sm:flex-wrap sm:gap-x-5">
                <li>Project Management</li>
                <li>Business Operations</li>
                <li>Digital Solutions</li>
              </ul>
            </div>
          </div>
          <CinematicLandscapeVideo className="min-w-0" />
        </div>
      </div>
    </header>
  )
}
