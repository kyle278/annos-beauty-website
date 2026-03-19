"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  as?: "div" | "section" | "article";
};

function getDirectionClass(direction: RevealProps["direction"]) {
  switch (direction) {
    case "left":
      return "reveal-left";
    case "right":
      return "reveal-right";
    default:
      return "reveal-up";
  }
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  as = "div",
}: RevealProps) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = as === "div" ? divRef.current : as === "section" ? sectionRef.current : articleRef.current;

    if (!node) {
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (media.matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [as]);

  const sharedProps = {
    className: [
      "reveal",
      getDirectionClass(direction),
      isVisible ? "is-visible" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
    style: { transitionDelay: `${delay}ms` },
  };

  if (as === "section") {
    return (
      <section ref={sectionRef} {...sharedProps}>
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article ref={articleRef} {...sharedProps}>
        {children}
      </article>
    );
  }

  return (
    <div ref={divRef} {...sharedProps}>
      {children}
    </div>
  );
}
