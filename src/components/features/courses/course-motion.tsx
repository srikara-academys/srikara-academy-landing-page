"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Restrained motion vocabulary for course pages: one easing, short distances,
 * play-once reveals. Everything collapses to static rendering when the user
 * prefers reduced motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "div" | "section" | "ul" | "ol" | "li" | "p" | "dl";

export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 18,
  className,
  ...rest
}: {
  children: React.ReactNode;
  as?: Tag;
  delay?: number;
  y?: number;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  if (reduced) {
    const Static = as as React.ElementType;
    return (
      <Static className={className} {...rest}>
        {children}
      </Static>
    );
  }
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </MotionTag>
  );
}

const groupVariants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** A list whose direct <StaggerItem> children reveal one after another. */
export function Stagger({
  children,
  as = "ul",
  stagger = 0.07,
  className,
  onLoad = false,
}: {
  children: React.ReactNode;
  as?: Tag;
  stagger?: number;
  className?: string;
  /** Animate on mount instead of when scrolled into view (hero content). */
  onLoad?: boolean;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    const Static = as as React.ElementType;
    return <Static className={className}>{children}</Static>;
  }
  const MotionTag = motion[as] as typeof motion.ul;
  return (
    <MotionTag
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      {...(onLoad
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } })}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  as = "li",
  className,
  ...rest
}: {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  const reduced = useReducedMotion();
  if (reduced) {
    const Static = as as React.ElementType;
    return (
      <Static className={className} {...rest}>
        {children}
      </Static>
    );
  }
  const MotionTag = motion[as] as typeof motion.li;
  return (
    <MotionTag
      className={className}
      variants={itemVariants}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </MotionTag>
  );
}

/** Height-animated disclosure panel for accordions. */
export function Collapse({
  open,
  id,
  children,
  className,
}: {
  open: boolean;
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return open ? (
      <div id={id} className={className}>
        {children}
      </div>
    ) : null;
  }
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key="panel"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="overflow-hidden"
        >
          <div className={className}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
