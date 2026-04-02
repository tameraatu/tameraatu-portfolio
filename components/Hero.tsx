"use client";

import { FileText, Folder, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { heroContent } from "@/lib/content";
import { fanLinks } from "@/lib/links";

import { FanLinkCard } from "./FanLinkCard";
import { LinkedInIcon } from "./LinkedInIcon";

const FAN_ITEMS = [
  {
    href: fanLinks.projects,
    label: "Projects — view work samples",
    shortLabel: "Projects",
    hoverTitle: "Projects",
    node: <Folder className="stroke-[2]" stroke="currentColor" fill="none" aria-hidden />,
  },
  {
    href: fanLinks.linkedin,
    label: "LinkedIn — opens in a new tab",
    shortLabel: "LinkedIn",
    hoverTitle: "LinkedIn",
    node: <LinkedInIcon aria-hidden />,
  },
  {
    href: fanLinks.resume,
    label: "Résumé — download or open PDF",
    shortLabel: "Résumé",
    hoverTitle: "Resume",
    node: <FileText className="stroke-[2]" stroke="currentColor" fill="none" aria-hidden />,
  },
  {
    href: fanLinks.email,
    label: "Email — compose a message",
    shortLabel: "Email",
    hoverTitle: "Email",
    node: <Mail className="stroke-[2]" stroke="currentColor" fill="none" aria-hidden />,
  },
] as const;

const SPREAD_MS = 750;

export function Hero() {
  const { name, role } = heroContent;
  const [fanOpen, setFanOpen] = useState(false);
  const [bounceReady, setBounceReady] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      queueMicrotask(() => {
        setFanOpen(true);
        setBounceReady(true);
      });
      return;
    }
    const spreadId = requestAnimationFrame(() => setFanOpen(true));
    const bounceTimer = window.setTimeout(() => setBounceReady(true), SPREAD_MS);
    return () => {
      cancelAnimationFrame(spreadId);
      window.clearTimeout(bounceTimer);
    };
  }, []);

  return (
    <section
      className="mx-auto flex min-h-screen w-full max-w-[min(100vw,96rem)] flex-col overflow-x-clip px-[108px] pb-20 pt-16 max-[600px]:px-6 sm:pt-20"
      aria-labelledby="hero-heading"
    >
      <div className="flex min-h-[min(52vh,480px)] w-full flex-col justify-center">
        <h1
          id="hero-heading"
          className="hero-pop-in w-full px-1 text-center text-[#1D1D1F]"
          style={{ animationDelay: "0ms" }}
        >
          <span className="block text-[length:clamp(3.25rem,min(calc((100vw-7.5rem)/9),22rem),20rem)] font-semibold leading-[0.98] tracking-[-0.02em]">
            {name}
          </span>
        </h1>
        <p
          className="hero-pop-in mx-auto mt-6 max-w-2xl text-center text-[18px] leading-snug text-[#1D1D1F]/85"
          style={{ animationDelay: "80ms" }}
        >
          {role}
        </p>
      </div>

      <div
        className="fan-stage mx-auto mt-[max(0rem,calc(1rem-32px))] sm:mt-[calc(2.5rem-32px)]"
        role="list"
        aria-label="Projects and links"
      >
        {FAN_ITEMS.map((item, i) => (
          <div
            key={item.shortLabel}
            role="listitem"
            className={"fan-slot fan-slot--" + i + (fanOpen ? " is-open" : "")}
          >
            <div
              className={
                "group relative flex flex-col items-center justify-center" +
                (bounceReady ? " fan-tile-idle" : "")
              }
              style={
                bounceReady
                  ? { animationDelay: `${i * 0.15}s` }
                  : undefined
              }
            >
              <FanLinkCard
                href={item.href}
                ariaLabel={item.label}
                variant="squircle"
                bounceHover={bounceReady}
              >
                {item.node}
              </FanLinkCard>
              <span
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-md bg-[#1D1D1F] px-2.5 py-1 text-center text-[11px] font-medium tracking-wide text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                role="tooltip"
              >
                {item.hoverTitle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
