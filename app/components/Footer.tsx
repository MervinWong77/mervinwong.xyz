import { support } from "./ui"

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 py-8 md:mt-24">
      <p data-keep-clear className={support}>
        © {new Date().getFullYear()} Mervin Wong · Ideas, work & everything in between
      </p>
    </footer>
  )
}