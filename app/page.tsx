import type { Metadata } from "next";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Experiment } from "./components/Experiment";
import { Footer } from "./components/Footer";
import { GradientBackdrop } from "./components/GradientBackdrop";
import { Hero } from "./components/Hero";
import { HowIWork } from "./components/HowIWork";
import { InteractiveSpot } from "./components/InteractiveSpot";
import { MusicPlayer } from "./components/MusicPlayer";
import { SelectedWork } from "./components/SelectedWork";
import { SocialLinks } from "./components/SocialLinks";
import { ThingsInto } from "./components/ThingsInto";
import { WanderingSwordsman } from "./components/WanderingSwordsman";
import {
  getSiteUrl,
  pageDescription,
  pageTitle,
  shareImage,
  socialLinks,
} from "./content/site";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "/",
    siteName: "Mervin Wong",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage.url],
  },
};

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mervin Wong",
    url: getSiteUrl(),
    description: pageDescription,
    sameAs: socialLinks.map((link) => link.href),
  };

  return (
    <div className="relative grid h-dvh grid-rows-[minmax(0,1fr)_auto] bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GradientBackdrop />
      <div data-scroll-root className="relative z-10 min-h-0 overflow-x-clip overflow-y-auto scroll-smooth">
        <main className="relative">
          <div
            data-content-column
            className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2"
            aria-hidden
          />
          <Hero />
          <About />
          <HowIWork />
          <Experience />
          <SelectedWork />
          <Experiment />
          <ThingsInto />
          <InteractiveSpot />
          <SocialLinks />
          <Footer />
        </main>
      </div>
      <WanderingSwordsman />
      <div
        data-music-bar
        className="relative z-40 flex items-end justify-start border-t border-line bg-background px-4 py-2 sm:justify-between sm:px-6"
      >
        <div
          className="pointer-events-none absolute right-4 bottom-0 h-24 w-44 sm:pointer-events-auto sm:static sm:h-24 sm:w-[28rem]"
          data-wander-dock=""
        />
        <MusicPlayer />
      </div>
    </div>
  );
}
