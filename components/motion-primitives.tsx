"use client";

import * as m from "motion/react-m";
import {
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cloneElement, isValidElement, useRef } from "react";

const TEXT_REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractPlainText).join("");
  }
  if (isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractPlainText(node.props.children);
  }
  return "";
}

function renderLetterRevealNodes(
  node: React.ReactNode,
  cursor: { index: number },
  baseDelay: number,
  step: number,
  active: boolean,
  path: string
): React.ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    const raw = String(node);
    const segments = raw.split(/(\s+)/);

    return segments.map((segment, segIdx) => {
      if (!segment) return null;
      if (/^\s+$/.test(segment)) {
        return segment;
      }

      return Array.from(segment).map((char, charOffset) => {
        const currentIndex = cursor.index;
        cursor.index += 1;
        return (
          <m.span
            key={`${path}-${segIdx}-${charOffset}-${currentIndex}`}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: active ? 1 : 0.2 }}
            transition={{
              duration: 0.36,
              delay: baseDelay + currentIndex * step,
              ease: TEXT_REVEAL_EASE,
            }}
          >
            {char}
          </m.span>
        );
      });
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) =>
      renderLetterRevealNodes(
        child,
        cursor,
        baseDelay,
        step,
        active,
        `${path}-${idx}`
      )
    );
  }

  if (isValidElement<{ children?: React.ReactNode }>(node)) {
    return cloneElement(
      node,
      { key: node.key ?? path },
      renderLetterRevealNodes(
        node.props.children,
        cursor,
        baseDelay,
        step,
        active,
        `${path}-el`
      )
    );
  }

  return node;
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.12 },
          })}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className || undefined}
    >
      {children}
    </m.div>
  );
}

export function HairlineRule({
  delay = 0,
  immediate = false,
  className = "",
}: {
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-px w-full bg-border ${className}`} />;
  }

  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      {...(immediate
        ? { animate: { scaleX: 1, opacity: 1 } }
        : {
            whileInView: { scaleX: 1, opacity: 1 },
            viewport: { once: true, amount: 0.6 },
          })}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-px w-full origin-left bg-border ${className}`}
    />
  );
}

export function TextReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.18 });

  if (prefersReduced) {
    return <div className={className || undefined}>{children}</div>;
  }

  const active = immediate || isInView;
  const plainText = extractPlainText(children);
  const charCount = Array.from(plainText.replace(/\s+/g, "")).length;
  const step = Math.min(0.024, 1.15 / Math.max(charCount, 1));
  const cursor = { index: 0 };

  if (isValidElement<{ children?: React.ReactNode }>(children)) {
    const animatedContent = renderLetterRevealNodes(
      children.props.children,
      cursor,
      delay,
      step,
      active,
      "tr"
    );

    const clonedHeading = cloneElement(
      children,
      undefined,
      <>
        <span className="sr-only">{plainText}</span>
        <span aria-hidden="true">{animatedContent}</span>
      </>
    );

    return (
      <div ref={containerRef} className={className || undefined}>
        {clonedHeading}
      </div>
    );
  }

  const animatedFallback = renderLetterRevealNodes(
    children,
    cursor,
    delay,
    step,
    active,
    "tr"
  );

  return (
    <div ref={containerRef} className={className || undefined}>
      <span className="sr-only">{plainText}</span>
      <span aria-hidden="true">{animatedFallback}</span>
    </div>
  );
}

export function HeroParallaxWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <m.div
        style={prefersReduced ? undefined : { y, scale, opacity }}
        className="w-full"
      >
        {children}
      </m.div>
    </div>
  );
}
