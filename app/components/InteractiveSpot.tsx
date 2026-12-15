"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { RefreshCw, Sparkle } from "lucide-react";
import { btnSecondary, display, frame, iconGlyph, label, section, sectionTitle, support } from "./ui";

const thoughts = [
  "The room felt quieter after the rain.",
  "Someone nearby was making coffee.",
  "今天的云移动得很慢。",
  "The lamp stayed on longer than usual.",
  "有时候只是坐着也很好。",
  "A soft breeze came in through the window.",
  "夜晚让很多事情变轻了。",
  "The page remained open for hours.",
  "今天适合慢一点。",
  "The sky looked washed out this evening.",
  "楼下传来很轻的说话声。",
  "Nothing urgent for now.",
  "风吹进来的时候，刚好。",
  "The tea went cold before I noticed.",
  "有些安静不需要解释。",
  "A little sunlight stayed on the table.",
  "今天的空气有一点温柔。",
  "The hallway lights were still on.",
  "窗外的树影摇得很轻。",
  "Some nights feel softer than others.",
  "The rain sounded distant tonight.",
  "今天没有特别想去哪里。",
  "A quiet song kept looping somewhere.",
  "风停下来的时候，很安静。",
  "The window was left slightly open.",
  "有些时刻不需要记录。",
  "The afternoon passed slowly today.",
  "今晚想早点休息。",
  "The moon looked smaller than usual.",
  "有人正在远处煮晚餐。",
] as const;

const illustrations = [
  "lc-book.png",
  "lc-cloud.png",
  "lc-coffee.png",
  "lc-mountain.png",
  "lc-flower.png",
  "lc-house.png",
  "lc-lantern.png",
  "lc-leaf.png",
  "lc-moon.png",
  "lc-paperplane.png",
  "lc-tree.png",
  "lc-rain.png",
  "lc-sprout.png",
  "lc-stars.png",
  "lc-sun.png",
  "lc-wave.png",
] as const;

const exploring = [
  "Slow mornings & film cameras",
  "Seasonal cooking with friends",
  "Quiet interfaces with personality",
  "Urban green spaces & botanical gardens",
] as const;

function pickNextIndex(current: number, total: number) {
  if (total < 2) return current;

  let next = current;

  while (next === current) {
    next = Math.floor(Math.random() * total);
  }

  return next;
}

export function InteractiveSpot() {
  const [thoughtIndex, setThoughtIndex] = useState(0);
  const [illustrationIndex, setIllustrationIndex] = useState(0);

  const nextThought = useCallback(() => {
    setThoughtIndex((i) => pickNextIndex(i, thoughts.length));
    setIllustrationIndex((i) => pickNextIndex(i, illustrations.length));
  }, []);

  const thought = thoughts[thoughtIndex];
  const illustration = illustrations[illustrationIndex];

  return (
    <section id="corner" className={section} aria-labelledby="spot-heading">
      <div className={frame}>
        <h2 id="spot-heading" className={sectionTitle}>
          A little corner
        </h2>

        <div
          data-keep-clear
          className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-x-16"
        >
          <div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className={label}>What&apos;s on my mind</p>
              <button type="button" onClick={nextThought} className={btnSecondary}>
                <RefreshCw className={iconGlyph} aria-hidden />
                Another thought
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p
                key={thoughtIndex}
                className={`${display} animate-quote-in min-h-[4.5rem] max-w-[18ch] pb-1 text-[1.7rem] font-medium italic leading-[1.35] text-foreground md:text-[2rem]`}
              >
                {thought}
              </p>
              <div
                key={`${illustration}-${thoughtIndex}`}
                className="animate-quote-in animate-corner-pixel-float h-[112px] w-[112px] shrink-0"
                aria-hidden
              >
                <Image
                  src={`/illustrations/little-corner/${illustration}`}
                  alt=""
                  width={125}
                  height={125}
                  className="h-[112px] w-[112px] select-none object-contain"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className={`${label} flex items-center gap-2`}>
              <Sparkle className="size-3.5 text-accent" aria-hidden />
              Currently exploring
            </p>
            <ul className="mt-5">
              {exploring.map((item) => (
                <li
                  key={item}
                  className={`${support} border-b border-line py-3 text-base text-foreground/85 first:pt-0`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
