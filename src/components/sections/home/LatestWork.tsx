"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Highlight from "@/components/common/highlight";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";

interface Scroll {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Project {
  name: string;
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  link: string;
  /** Tall full-page capture that scrolls in the preview, like a screen recording. */
  scroll?: Scroll;
  images: { src: string; alt: string; description: string }[];
  story: ReactNode;
}

const projects: Project[] = [
  {
    name: "Gummy Fruit",
    kind: "hobby, game dev",
    year: "2026",
    summary:
      "A squishy drop-and-merge fruit game I build for fun, playable on the web at gummy-fruit.com and on Android.",
    stack: ["Next.js", "three.js", "TypeScript", "PostgreSQL", "Prisma", "Unity", "C#"],
    link: "https://gummy-fruit.com/",
    images: [
      {
        src: "/images/gummyfruit/desktop.webp",
        alt: "Gummy Fruit on desktop: fruits stacked in the cup, the fruit chain and the score",
        description: "The web version on desktop, mid-game.",
      },
      {
        src: "/images/gummyfruit/store-drop-merge.webp",
        alt: "Gummy Fruit store screenshot: drop, merge, grow the king",
        description: "Drop, merge and grow King Wally, the giant watermelon.",
      },
      {
        src: "/images/gummyfruit/store-king-pop.webp",
        alt: "Gummy Fruit store screenshot: two kings merging into a King Pop",
        description: "Two King Wallys make a King Pop, worth +2,000 points.",
      },
      {
        src: "/images/gummyfruit/store-leaderboard.webp",
        alt: "Gummy Fruit store screenshot: a leaderboard you can trust",
        description: "A leaderboard you can trust: every ranked score is replayed on the server.",
      },
      {
        src: "/images/gummyfruit/store-fruit-chain.webp",
        alt: "Gummy Fruit store screenshot: the fruit chain from Bloo to King Wally",
        description: "The fruit chain, from Bloo the blueberry to King Wally.",
      },
    ],
    story: (
      <>
        Gummy Fruit is a drop-and-merge puzzle game: drop gummy fruits into a
        cup, merge matching ones, and grow all the way up to King Wally, the
        giant watermelon. It&apos;s free, with no ads and no in-app purchases.
        <br />
        <br />
        The web version runs on Next.js and three.js, with custom soft-body
        physics that make every fruit wobble and squish. The browser never
        sends a score: the server replays every drop through the same physics,
        so the global leaderboard stays fair. The Android app is a Unity
        rebuild whose physics is a line-by-line C# port of the web version, so
        a game scores the same on both.{" "}
        <a
          href="https://play.google.com/store/apps/details?id=com.jaffarjjati.gummyfruit"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:bg-accent hover:text-black"
        >
          Get it on Google Play ↗
        </a>
      </>
    ),
  },
  {
    name: "B+ Fitness",
    kind: "work, fullstack",
    year: "2025",
    summary:
      "An AI trainer that writes your daily workout menu, for people who want a steady exercise habit instead of a perfect score.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind", "Stripe"],
    link: "https://bplus-fitness.id/",
    scroll: {
      src: "/images/bplus/landing-800.webp",
      width: 800,
      height: 2542,
      alt: "B+ Fitness landing page, scrolling from the hero to the pricing plans",
    },
    images: [
      {
        src: "/images/bplus/dashboard-workout.webp",
        alt: "B+ Fitness dashboard with today's workout menu, set tracking and rest timer",
        description: "Daily workout menu: set tracking, rest timer and the AI coach's message.",
      },
      {
        src: "/images/bplus/dashboard-menu.webp",
        alt: "B+ Fitness form for building today's workout menu",
        description: "Building today's menu: condition, focus area, location, duration and intensity.",
      },
    ],
    story: (
      <>
        B+ Fitness helps people build an exercise habit. Instead of chasing a
        perfect score and then quitting, the idea is to stay consistent at a
        &quot;B+&quot; level. An AI trainer writes a daily workout menu from how
        you feel, the body part you want to focus on, where you train, and how
        long and hard you want to go, then gives feedback and keeps your streak
        going.
        <br />
        <br />
        I work on it as a fullstack developer, building the Next.js web app on
        top of PostgreSQL and Prisma: the daily menu and workout tracking,
        roadmap targets, weekly reviews, and Pro subscriptions with Stripe.
      </>
    ),
  },
  {
    name: "Seven Clean Seas",
    kind: "work, webflow developer",
    year: "2025",
    summary:
      "An ocean-impact organisation recovering plastic in the world's most polluted hotspots. I implemented the site's UI in Webflow.",
    stack: ["Webflow", "HTML", "CSS", "Responsive design"],
    link: "https://www.sevencleanseas.com/",
    scroll: {
      src: "/images/sevencleanseas/landing-800.webp",
      width: 800,
      height: 5794,
      alt: "Seven Clean Seas home page, scrolling from the impact counters to the social impact section",
    },
    images: [
      {
        src: "/images/sevencleanseas/hero.webp",
        alt: "Seven Clean Seas hero with live counters for ocean plastic recovered and lives improved",
        description: "Hero with live impact counters and partner logos.",
      },
      {
        src: "/images/sevencleanseas/what-we-do.webp",
        alt: "Seven Clean Seas grid of six recovery programmes",
        description: "What we do: six recovery programmes as image cards.",
      },
      {
        src: "/images/sevencleanseas/social-impact.webp",
        alt: "Seven Clean Seas social impact section with the crew photo",
        description: "Social impact: fair, full-time employment for every crew member.",
      },
      {
        src: "/images/sevencleanseas/periscope.webp",
        alt: "Seven Clean Seas Periscope transparency platform shown on a laptop",
        description: "Periscope, the transparency platform, with a call to book a demo.",
      },
    ],
    story: (
      <>
        Seven Clean Seas is an ocean-impact organisation on a mission to become
        the largest preventer of ocean plastic pollution, building recovery
        projects in some of the world&apos;s most polluted hotspots, with crews
        who are directly employed and fairly paid.
        <br />
        <br />
        My part was UI implementation as a Webflow developer: turning the
        designs into the live, responsive Webflow site, from the impact counters
        and programme cards to the social impact and Periscope sections, across
        desktop, tablet and mobile.
      </>
    ),
  },
  {
    name: "MACS",
    kind: "work, webflow developer",
    year: "2025",
    summary:
      "The Maritime Association for Clean Seas unites the shipping industry against ocean plastic. I implemented the site's UI in Webflow.",
    stack: ["Webflow", "HTML", "CSS", "Responsive design"],
    link: "https://www.macs.earth/",
    scroll: {
      src: "/images/macs/landing-800.webp",
      width: 800,
      height: 6198,
      alt: "MACS home page, scrolling from the hero to the footer",
    },
    images: [
      {
        src: "/images/macs/hero.webp",
        alt: "MACS hero: Protecting the waters you work on, over an aerial shot of a container ship",
        description: "Hero: “Protecting the waters you work on”.",
      },
      {
        src: "/images/macs/maritime-concern.webp",
        alt: "MACS section explaining why ocean plastic is a maritime concern, with three facts",
        description: "Why ocean plastic is a maritime concern, in three facts.",
      },
      {
        src: "/images/macs/objectives.webp",
        alt: "MACS objectives and four focus areas as cards",
        description: "Two objectives and four focus areas, from research to advocacy.",
      },
      {
        src: "/images/macs/opportunity.webp",
        alt: "MACS opportunity section with vessel, crew and tonnage counters",
        description: "The opportunity: vessels, crew and tonnes of plastic committed.",
      },
      {
        src: "/images/macs/community.webp",
        alt: "MACS community feed of LinkedIn posts",
        description: "Latest from the MACS community, pulled from LinkedIn.",
      },
    ],
    story: (
      <>
        The Maritime Association for Clean Seas (MACS) unites the maritime
        industry behind the IMO&apos;s action plan on marine plastic litter,
        helping companies reduce plastic use, improve waste practices and
        prevent ocean plastic pollution across the value chain, with funds going
        into Seven Clean Seas recovery programmes.
        <br />
        <br />
        As with Seven Clean Seas, my part was UI implementation as a Webflow
        developer: turning the designs into the live, responsive Webflow site,
        from the hero and impact counters to the objectives, membership and
        community sections.
      </>
    ),
  },
  {
    name: "PT Aino Indonesia",
    kind: "work, acasia team",
    year: "2023",
    summary:
      "Acasia manages routes, stops, ticketing, transactions and settlements for public transport, parking and tourism.",
    stack: ["Go", "Echo", "PostgreSQL", "MongoDB", "Vue.js"],
    link: "https://www.ainosi.co.id",
    images: [
      {
        src: "/images/aino-1.jpg",
        alt: "Aino Indonesia Home page",
        description: "Home page of Aino Indonesia.",
      },
      {
        src: "/images/aino-2.jpg",
        alt: "Aino Indonesia update teman bus impact.",
        description: "Aino Indonesia update teman bus impact.",
      },
      {
        src: "/images/WhatsApp Image 2025-03-25 at 10.30.51 PM.jpeg",
        alt: "Acasia team full squad 7 September 2023.",
        description: "Acasia team full squad 7 September 2023.",
      },
      {
        src: "/images/WhatsApp Image 2025-03-25 at 10.30.52 PM.jpeg",
        alt: "Acasia team lembur hari ke..",
        description: "Acasia team lembur hari ke..",
      },
    ],
    story: (
      <>
        PT Aino Indonesia is a company specializing in public transportation and
        its surrounding ecosystem, including parking and tourism/ticketing. At
        Aino, I am part of the Acasia team. Acasia is a product designed to
        manage routes, stops, ticketing, transactions, and settlements.
        <br />
        <br />
        In Acasia, we use Golang with the Echo framework for the backend,
        PostgreSQL and MongoDB for the databases, and Vue.js for frontend
        development.
      </>
    ),
  },
];

// Chars are grouped by word so a narrow screen wraps between words, never
// mid-word. `i` is the running index (spaces included) that drives the stagger.
const titleWords = (() => {
  let n = 0;
  return "Latest Work".split(" ").map((word) => {
    const chars = word.split("").map((char) => ({ char, i: n++ }));
    n++; // the space
    return chars;
  });
})();

// Variants read the direction via `custom`, so the leaving card uses the
// latest direction too (a plain exit prop would keep its stale value).
const slide = {
  enter: (d: number) => ({ x: d * 80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -80, opacity: 0 }),
};

const HOLD_MS = 3000;

// Scrolls a full-page capture like a person reading it: hold a screen, glide
// one screen down, repeat, then cut back to the top. A continuous pan never
// rests, which is what made it dizzying. Pauses on hover; still for
// reduced-motion users.
//
// Moved with transform (GPU-composited) rather than object-position, which
// repainted the whole tall image every frame of a glide. The file is already
// sized for the preview, so it's served as-is instead of re-encoded.
const SiteScroll = ({ src, alt, width, height }: Scroll) => {
  const reduceMotion = useReducedMotion();
  const [stops, setStops] = useState(1);
  const [travel, setTravel] = useState(0); // % of the image height that can scroll
  const [stop, setStop] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduceMotion || hovered || stops < 2) return;
    const t = setTimeout(() => setStop((s) => (s + 1) % stops), HOLD_MS);
    return () => clearTimeout(t);
  }, [stop, stops, hovered, reduceMotion]);

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      // ponytail: stops are measured once on load; a resize keeps the old count.
      onLoad={(e) => {
        const img = e.currentTarget;
        const boxH = img.parentElement!.clientHeight;
        const imgH = img.clientHeight;
        setStops(Math.max(1, Math.ceil(imgH / boxH)));
        setTravel(Math.max(0, ((imgH - boxH) / imgH) * 100));
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="h-auto w-full will-change-transform"
      style={{
        transform: `translateY(-${stops > 1 ? (travel * stop) / (stops - 1) : 0}%)`,
        // Glide down; jump (no transition) when wrapping back to the top.
        transition: stop === 0 ? "none" : "transform 1.1s cubic-bezier(0.65, 0, 0.35, 1)",
      }}
    />
  );
};

const pad = (n: number) => String(n).padStart(2, "0");
const squareBtn =
  "flex h-14 w-14 items-center justify-center border-2 border-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const LatestWork = () => {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const p = projects[index];

  const { ref: titleRef, inView: titleInView } = useInView({
    threshold: 0.4,
    triggerOnce: true,
  });

  const go = (step: number) => {
    setDir(step);
    setExpanded(false);
    setIndex((i) => (i + step + projects.length) % projects.length);
  };

  return (
    <section id="work" className="flex flex-col gap-10 border-t border-line py-24">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div ref={titleRef} className="flex flex-col gap-3">
          <span className="font-mono text-sm text-muted">
            [ 02 ] selected projects
          </span>
          {/* Title — characters wave in */}
          <h2 className="flex flex-wrap font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.92] tracking-[-0.03em]">
            {titleWords.map((chars, wi) => (
              <span
                key={wi}
                className={`inline-flex whitespace-nowrap ${wi < titleWords.length - 1 ? "mr-[0.25em]" : ""}`}
              >
                {chars.map(({ char, i }) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: 100, opacity: 0, skewX: 20 }}
                    animate={
                      titleInView
                        ? { y: 0, opacity: 1, skewX: 0 }
                        : { y: 100, opacity: 0, skewX: 20 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 90,
                      damping: 12,
                      delay: i * 0.05,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <p className="mr-2 flex items-baseline gap-1" aria-live="polite">
            <span className="font-display text-3xl">{pad(index + 1)}</span>
            <span className="font-mono text-muted">/ {pad(projects.length)}</span>
          </p>
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => go(-1)}
            className={`${squareBtn} hover:bg-accent hover:text-black`}
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => go(1)}
            className={`${squareBtn} bg-ink text-accent hover:bg-accent hover:text-black dark:text-black`}
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.article
          key={p.name}
          data-perch="work"
          className="flex flex-col border-2 border-ink bg-panel shadow-[10px_10px_0_var(--ink)] md:shadow-[14px_14px_0_var(--ink)] lg:flex-row"
          custom={dir}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 90, damping: 16 }}
        >
          <div className="relative aspect-[16/10] border-b-2 border-ink bg-[#ededea] lg:aspect-auto lg:min-h-[520px] lg:flex-1 lg:border-r-2 lg:border-b-0 dark:bg-[#1c1c1d]">
            {p.scroll ? (
              <div className="absolute inset-4 overflow-hidden border border-ink md:inset-8">
                <SiteScroll key={p.scroll.src} {...p.scroll} />
              </div>
            ) : (
              <Image
                src={p.images[0].src}
                alt={p.images[0].alt}
                fill
                sizes="(min-width: 1024px) 880px, 100vw"
                className="object-contain p-4 md:p-8"
              />
            )}
          </div>

          <div className="flex flex-col justify-between gap-10 p-8 lg:w-[420px] lg:p-10">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                {/* Remounts with the card, so it sweeps again on every project */}
                <Highlight
                  delay={0.25}
                  className="px-2.5 py-1 font-mono text-sm font-semibold"
                >
                  {pad(index + 1)} — {p.kind}
                </Highlight>
                <span className="font-mono text-sm text-muted">{p.year}</span>
              </div>
              <h3 className="font-display text-4xl leading-none tracking-tight">
                {p.name}
              </h3>
              <p className="leading-relaxed text-ink/75">{p.summary}</p>
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="border border-ink px-2.5 py-1 font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="flex h-14 flex-1 items-center justify-between bg-ink px-5 font-semibold text-paper hover:bg-accent hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                view live
                <ArrowUpRightIcon className="h-5 w-5" />
              </a>
              <button
                type="button"
                aria-expanded={expanded}
                aria-label={expanded ? "Hide details" : "Show details"}
                onClick={() => setExpanded((e) => !e)}
                className={`${squareBtn} hover:bg-accent hover:text-black`}
              >
                {expanded ? (
                  <ArrowsPointingInIcon className="h-5 w-5" />
                ) : (
                  <ArrowsPointingOutIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Details: the full story and every image */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="grid grid-cols-1 gap-10 pt-6 lg:grid-cols-[1fr_2fr]"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <p className="leading-relaxed">{p.story}</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {p.images.map((img) => (
                <figure key={img.src} className="flex flex-col gap-2">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={500}
                    className="h-auto w-full border border-ink"
                  />
                  <figcaption className="font-mono text-xs text-muted">
                    ( {img.description} )
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default LatestWork;
