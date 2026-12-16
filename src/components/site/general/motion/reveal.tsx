"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Reveal — plays an entrance animation the first time an element
 * scrolls into view.
 *
 * - Adds NO padding and NO background.
 * - Uses the anim-* classes from globals.css (our own keyframes).
 * - Renders the element you choose with `as` (div by default), so it can
 *   be a direct grid child without extra wrappers.
 * - Plays once. If IntersectionObserver is missing, it shows immediately.
 */

type RevealProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  /** Delay in ms, used to stagger several reveals */
  delay?: number;
  direction?: "up" | "left" | "right" | "pop" | "fade";
};

const ANIMATION = {
  up: "anim-rise",
  left: "anim-slide-left",
  right: "anim-slide-right",
  pop: "anim-pop",
  fade: "anim-fade",
} as const;

export function Reveal({
  as: Component = "div",
  delay = 0,
  direction = "up",
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      style={{ ...style, "--delay": `${delay}ms` } as React.CSSProperties}
      className={cn(visible ? ANIMATION[direction] : "opacity-0", className)}
      {...props}
    >
      {children}
    </Component>
  );
}