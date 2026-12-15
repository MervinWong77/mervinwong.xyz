import { frame, support } from "./ui"

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${frame} py-8 md:py-10`}>
        <p data-keep-clear className={support}>
          © {new Date().getFullYear()} Mervin Wong · Ideas, work & everything in between
        </p>
      </div>
    </footer>
  )
}
