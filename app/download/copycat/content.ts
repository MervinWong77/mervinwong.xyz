import { APP_ICON, getArtifactMeta } from "./release";

export function getCopyCatProduct() {
  const artifact = getArtifactMeta();

  return {
    name: "CopyCat",
    tagline: "Find your hidden copies.",
    description:
      "A premium macOS companion that finds exact duplicate files, shows what you can recover, and only moves what you approve to Trash.",
    shortDescription:
      "Exact duplicate finder for macOS — recover storage without losing the files that matter.",
    version: "0.1.0",
    build: 4,
    platform: "macOS",
    minOs: "macOS 14 Sonoma",
    status: "Private beta",
    releaseDateLabel: "December 15, 2026",
    downloadUrl: artifact.href,
    downloadFilename: artifact.filename,
    fileSizeLabel: artifact.fileSizeLabel,
    sha256: artifact.sha256,
    assets: {
      icon: APP_ICON,
      iconLarge: APP_ICON,
      brandMark: "/downloads/copycat/brand/brand-mark-white.svg",
    },
  };
}

/** Single source folder — replace PNGs in place; do not hardcode alternate paths. */
export const SCREENSHOTS_DIR = "/projects/copycat/screenshots" as const;

function screenshot(name: string) {
  return `${SCREENSHOTS_DIR}/${name}`;
}

export const homeScreenshotSrc = screenshot("home.png");

export const screenshots = [
  {
    id: "home",
    title: "Home",
    caption: "Choose folders or drives, then start scanning.",
    src: screenshot("home.png"),
    width: 1080,
    height: 720,
  },
  {
    id: "scanning",
    title: "Scanning",
    caption: "Live progress while CopyCat compares file contents.",
    src: screenshot("scanning.png"),
    width: 1080,
    height: 720,
  },
  {
    id: "review",
    title: "Review",
    caption: "Decide what to keep — with clear recommendations.",
    src: screenshot("review.png"),
    width: 1080,
    height: 720,
  },
  {
    id: "cleanup",
    title: "Cleanup",
    caption: "Nothing moves until you approve.",
    src: screenshot("cleanup.png"),
    width: 1080,
    height: 720,
  },
  {
    id: "empty",
    title: "Empty",
    caption: "When there’s nothing to clean, CopyCat says so clearly.",
    src: screenshot("empty.png"),
    width: 1080,
    height: 720,
  },
] as const;

export const features = [
  {
    title: "Exact matches only",
    body: "Full SHA-256 verification means every group is truly identical — not “looks similar.”",
    mascot: "/downloads/copycat/mascot/search.png",
    mascotAlt: "CopyCat searching with a magnifying glass",
  },
  {
    title: "Discover recoverable space",
    body: "See how much storage you can reclaim before you clean a single file.",
    mascot: "/downloads/copycat/mascot/found.png",
    mascotAlt: "CopyCat finding a duplicate",
  },
  {
    title: "Review with confidence",
    body: "Group-by-group review with keep recommendations, Quick Look, and clear paths.",
    mascot: "/downloads/copycat/mascot/proud.png",
    mascotAlt: "CopyCat looking proud",
  },
  {
    title: "Safe cleanup",
    body: "Approved duplicates go to Trash. CopyCat never permanently deletes for you.",
    mascot: "/downloads/copycat/mascot/cleanup.png",
    mascotAlt: "CopyCat cleaning up",
  },
  {
    title: "A clever companion",
    body: "The cat communicates state — waiting feels intelligent, cleanup feels trustworthy.",
    mascot: "/downloads/copycat/mascot/wave.png",
    mascotAlt: "CopyCat waving",
  },
  {
    title: "Private by design",
    body: "Scans stay on your Mac. No account, no cloud upload, no telemetry dashboard.",
    mascot: "/downloads/copycat/mascot/sleep.png",
    mascotAlt: "CopyCat sleeping peacefully",
  },
] as const;

export const requirements = [
  { label: "macOS", value: "14 Sonoma or later" },
  { label: "Chip", value: "Apple silicon or Intel" },
  { label: "Disk", value: "About 50 MB for the app" },
  {
    label: "Permissions",
    value: "Folder access for scans, and Full Disk Access when Clean measures app caches",
  },
  { label: "Network", value: "Not required — fully offline" },
] as const;

export const changelog = [
  {
    version: "0.1.0",
    date: "December 15, 2026",
    title: "Build 4",
    items: [
      "Deep Clean can move Cursor and Visual Studio Code logs, Chrome’s pure caches, Sparkle installation caches, and the Google Updater download cache to Trash",
      "Cursor or Visual Studio Code must be quit before their logs can be cleaned, and Chrome must be quit before its caches can be cleaned",
      "Cookies, History, sessions, editor state, and every other storage detector stay out of direct cleanup",
    ],
  },
  {
    version: "0.1.0",
    date: "November 25, 2026",
    title: "Private beta",
    items: [
      "Scan Storage measures known locations in one scan, keeps running projects and unreadable folders out of Trash, and matches confirmation totals to the folders that will move",
      "Exact duplicate detection via size filtering and full SHA-256 verification",
      "Home flow for choosing folders and drives",
      "Animated scanning experience with live discovery metrics",
      "Duplicate review with keep recommendations",
      "Safe cleanup to Trash with confirmation and undo",
      "Quick Clean for caches, logs, developer leftovers, and disposable Cursor caches",
      "Safe / Review / Protected classification — Clean Safe Items does not touch persistent Cursor state or arbitrary /tmp files",
      "Twilight Teal dark interface with CopyCat mascot states",
      "External-drive duplicate cleanup and Deep Clean confirmations restored",
    ],
  },
] as const;

export const faqs = [
  {
    question: "Does CopyCat delete files permanently?",
    answer:
      "No. When you approve cleanup, CopyCat moves selected duplicates to Trash. You can restore them from Trash like any other file — and the finished screen keeps undo close at hand.",
  },
  {
    question: "Are “similar” photos or near-duplicates detected?",
    answer:
      "Not in 0.1.0. CopyCat finds exact duplicates only — files with identical content. That keeps results trustworthy and unambiguous.",
  },
  {
    question: "Does my data leave my Mac?",
    answer:
      "No. Scanning and hashing happen locally. There is no account sign-in and no cloud upload for your files.",
  },
  {
    question: "What do I need to grant access to?",
    answer:
      "Choose the folders or drives to scan for duplicates. Clean can measure app caches such as Chrome, Cursor, and updater folders after you grant Full Disk Access in System Settings.",
  },
  {
    question: "Which Macs are supported?",
    answer: "macOS 14 Sonoma or later, on Apple silicon or Intel Macs.",
  },
] as const;
