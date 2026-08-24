"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { clsx } from "@/lib/clsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Words snap upright from a 3D tip-back, staggered, on scroll-in. Visible by
 * default (SSR / no-JS / reduced motion); GSAP sets the from-state before paint.
 */
export function AnimatedTitle({
  as: Tag = "h2",
  children,
  className,
}: {
  as?: "h1" | "h2" | "h3";
  children: string;
  className?: string;
}) {
  const scope = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !scope.current) return;

      gsap.fromTo(
        scope.current.querySelectorAll("[data-word]"),
        {
          autoAlpha: 0,
          transform:
            "translate3d(12px, 44px, -50px) rotateY(48deg) rotateX(-28deg)",
        },
        {
          autoAlpha: 1,
          transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.045,
          scrollTrigger: { trigger: scope.current, start: "top 82%" },
        },
      );
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <Tag ref={scope} className={clsx("[perspective:800px]", className)}>
      {children.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-word
          className="mr-[0.26em] inline-block will-change-transform [transform-style:preserve-3d]"
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
