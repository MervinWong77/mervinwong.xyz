export type ExperienceRole = {
  id: string
  title: string
  organisation: string
  dates: string
  summary: string
}

export type SelectedWork = {
  id: string
  name: string
  context: string
  summary: string
}

export type PageSection = {
  id: string
  label: string
}

/**
 * Confirmed employment only. Leave this empty until official titles and
 * dates are verified. The homepage hides the section while it is empty.
 */
export const experience: ExperienceRole[] = []

/**
 * Short, confirmed project lines only. Involvement sentences stay factual
 * and editable. Do not add outcomes, metrics, or responsibilities that
 * were not supplied.
 */
export const selectedWork: SelectedWork[] = [
  {
    id: "wecloud",
    name: "WeCloud 2.0",
    context:
      "Multi-Brand System Migration · Business Integration · Project Coordination",
    summary: `Coordinated the migration from WC1.0 to WC2.0, bringing multiple brands and outlets into one system and workflow.

Brought business and technical teams together to gather requirements, read the existing operations, identify workflow improvements and write the development tickets. Kept stakeholders aligned, tracked progress and tested features against the business need through the migration.

Aligned different brand and outlet requirements into a more integrated way of running the business.`,
  },
  {
    id: "havahr",
    name: "HavaHR",
    context: "HR Technology · Product Development · Project Coordination",
    summary: `Defined and coordinated HavaHR, a human resource platform for day-to-day HR operations.

Worked with business and technical teams to set the requirements, shape the features, document the work, track development and test it against the business need.

Turned HR processes into a practical product for managing people operations.`,
  },
  {
    id: "other-projects",
    name: "Other Business & Digital Projects",
    context: "Website Development · E-Commerce · Business Integration",
    summary: `Coordinated website, e-commerce and digital business projects with clients, partners and technical teams.

Connected the parties, set the requirements, and kept development and integration on track.

On a Business Rejuvenation Program, coordinated communication and business integration across multiple companies, bringing people together and turning business ideas into working digital solutions.`,
  },
]

export const howIWork = {
  id: "how-i-work",
  label: "How I work",
  intro:
    "A few things that shape the way I approach work and collaboration.",
  skills: [
    {
      title: "Communication & Collaboration",
      description:
        "Connecting people, sharing ideas and keeping different teams aligned.",
    },
    {
      title: "Problem Solving",
      description:
        "Getting to the real constraint and choosing a practical way through it.",
    },
    {
      title: "Business Understanding",
      description:
        "Looking beyond individual tasks to understand needs, priorities and the bigger picture.",
    },
    {
      title: "Planning & Coordination",
      description:
        "Organising people, resources and activities to keep things moving forward.",
    },
    {
      title: "Adaptability",
      description:
        "Taking on new problems and using the right tools for the job.",
    },
    {
      title: "Continuous Improvement",
      description:
        "Exploring better ways to work, improve processes and turn ideas into action.",
    },
  ],
} as const

export const interests = [
  {
    title: "Technology and creativity",
    description:
      "Tools, side projects, and the pleasure of making something that feels considered.",
    illustration: "/illustrations/little-corner/lc-paperplane.png",
  },
  {
    title: "Nature and plants",
    description: "Quiet growth, and a green corner wherever I can find one.",
    illustration: "/illustrations/little-corner/lc-sprout.png",
  },
  {
    title: "Aquariums",
    description: "Fish, and the slow care of a small world underwater.",
    illustration: "/illustrations/little-corner/lc-wave.png",
  },
  {
    title: "Travel and photography",
    description: "New cities, film cameras, and light worth keeping.",
    illustration: "/illustrations/little-corner/lc-mountain.png",
  },
  {
    title: "Food",
    description: "Markets, home cooking, and tables shared with people.",
    illustration: "/illustrations/little-corner/lc-coffee.png",
  },
] as const

export const experiment = {
  id: "experiment",
  label: "Personal experiments",
  paragraphs: [
    "CopyCat is a macOS utility I’m building to help users understand their storage, find duplicate files and safely reclaim disk space.",
    "It started as a fix for my own storage problem. It is now a product I design and ship.",
  ],
  status: "Private beta",
  href: "/download/copycat",
  linkLabel: "Explore CopyCat",
} as const

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mervin-wong-ch/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mervin_wong",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mervin.hao/",
  },
  {
    label: "GitHub",
    href: "https://github.com/MervinWong77",
  },
] as const

export const pageTitle =
  "Mervin Wong · Project Management, Business Operations, Digital Solutions"

export const pageDescription =
  "Mervin Wong works across project management, business operations, and digital solutions. This is also a personal space for travel, plants, food, and quiet experiments."

export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Mervin Wong. Project Management, Business Operations, and Digital Solutions.",
} as const

/** Live site redirects the apex host to www. Keep canonical URLs on www. */
export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  if (
    !raw ||
    raw === "https://mervinwong.xyz" ||
    raw === "http://mervinwong.xyz" ||
    raw === "http://www.mervinwong.xyz"
  ) {
    return "https://www.mervinwong.xyz"
  }
  return raw
}

export function navigationSections(): PageSection[] {
  const sections: PageSection[] = [
    { id: "life-in-motion", label: "Life in Motion" },
    { id: "about", label: "About" },
    { id: howIWork.id, label: howIWork.label },
  ]

  if (experience.length > 0) {
    sections.push({ id: "experience", label: "Experience" })
  }
  if (selectedWork.length > 0) {
    sections.push({ id: "work", label: "Work" })
  }

  sections.push(
    { id: "experiment", label: "Experiments" },
    { id: "interests", label: "Interests" },
    { id: "corner", label: "Corner" },
    { id: "connect", label: "Connect" },
  )

  return sections
}
