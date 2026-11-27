"use client";

import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, MOTION_VIEWPORT } from "./tokens";

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  eyebrow?: string;
  eyebrowClassName?: string;
  showAccentBar?: boolean;
  accentAlign?: "left" | "center";
  wordStagger?: number;
  immediate?: boolean;
}

export function SplitHeading({
  text,
  as = "h2",
  className = "",
  eyebrow,
  eyebrowClassName = "",
  showAccentBar = false,
  accentAlign = "left",
  wordStagger = MOTION_STAGGER.base,
  immediate = false,
}: SplitHeadingProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  const HeadingTag = as;

  if (prefersReduced) {
    return (
      <div>
        {eyebrow && <p className={eyebrowClassName}>{eyebrow}</p>}
        <HeadingTag className={className}>{text}</HeadingTag>
        {showAccentBar && (
          <div
            aria-hidden="true"
            className={`mt-4 h-1 w-16 rounded-full bg-orange ${
              accentAlign === "center" ? "mx-auto" : ""
            }`}
          />
        )}
      </div>
    );
  }

  const containerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: MOTION_VIEWPORT };

  return (
    <m.div {...containerProps}>
      {eyebrow && (
        <m.p
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
            },
          }}
          className={eyebrowClassName}
        >
          {eyebrow}
        </m.p>
      )}
      <HeadingTag className={className} aria-label={text}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-1 -mb-1 align-bottom"
          >
            <m.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "105%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: {
                    duration: MOTION_DURATION.base,
                    delay: idx * wordStagger,
                    ease: MOTION_EASE,
                  },
                },
              }}
            >
              {word}
            </m.span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </HeadingTag>
      {showAccentBar && (
        <m.div
          aria-hidden="true"
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: MOTION_DURATION.base,
                delay: Math.min(words.length * wordStagger * 0.6, 0.35),
                ease: MOTION_EASE,
              },
            },
          }}
          style={{ transformOrigin: "left center" }}
          className={`mt-4 h-1 w-16 rounded-full bg-orange ${
            accentAlign === "center" ? "mx-auto" : ""
          }`}
        />
      )}
    </m.div>
  );
}
