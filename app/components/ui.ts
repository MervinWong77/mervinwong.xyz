const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"

const press =
  "transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]"

export const display = "font-display"

export const frame = "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10"

export const section = "scroll-mt-8 py-10 md:py-12"

export const sectionTitle = `${display} text-balance text-[2.35rem] font-medium leading-[1.08] tracking-[-0.03em] text-foreground md:text-[3.15rem]`

export const projectTitle = `${display} text-balance text-[1.85rem] font-medium leading-[1.12] tracking-[-0.03em] text-foreground md:text-[2.4rem]`

export const prose =
  "max-w-[68ch] text-[1.0625rem] leading-[1.75] text-foreground md:text-[1.125rem]"

export const support = "text-[0.975rem] leading-relaxed text-muted"

export const caption = `${display} pb-1 text-lg font-medium italic leading-[1.35] text-foreground md:text-xl`

export const label = "text-sm font-medium text-muted"

export const btn = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-[0.95rem] font-medium leading-none whitespace-nowrap ${press} ${focus}`

export const btnPrimary = `${btn} bg-foreground text-background hover:bg-accent`

export const btnSecondary = `${btn} border border-line bg-transparent text-foreground hover:border-foreground/35 hover:bg-foreground/[0.04]`

export const btnIcon = `inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-ivory text-foreground ${press} hover:border-foreground/30 hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 ${focus}`

export const navLink = `inline-flex min-h-11 items-center text-[0.92rem] font-medium whitespace-nowrap text-foreground underline decoration-transparent decoration-1 underline-offset-[0.32em] transition-[color,text-decoration-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-accent hover:decoration-accent focus-visible:decoration-accent lg:min-h-0 lg:pb-3 lg:pt-1 ${focus}`

export const textLink = `font-medium text-foreground underline decoration-accent/45 decoration-[1.5px] underline-offset-[0.28em] transition-[color,text-decoration-color] duration-150 hover:text-accent hover:decoration-accent ${focus}`

export const iconGlyph = "size-[1.125rem]"

export const control = `inline-flex size-11 items-center justify-center rounded-md text-foreground transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-beige active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${focus}`
