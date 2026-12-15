"use client";

import type { ReactNode } from "react";
import { navigationSections } from "../content/site";
import { navLink } from "./ui";

export function SiteNav({ trailing }: { trailing?: ReactNode }) {
  const sections = navigationSections();

  return (
    <nav aria-label="On this page" className="min-w-0 flex-1">
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5 lg:flex-nowrap lg:gap-x-5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                const target = document.getElementById(section.id);
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                history.pushState(null, "", `#${section.id}`);
              }}
              className={navLink}
            >
              {section.label}
            </a>
          </li>
        ))}
        {trailing ? <li className="lg:hidden">{trailing}</li> : null}
      </ul>
    </nav>
  );
}
