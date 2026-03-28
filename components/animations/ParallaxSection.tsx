"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

type ParallaxSectionProps = {
  children: ReactNode;
  backgroundImage?: string;
  speed?: number;
  className?: string;
  overlay?: boolean;
};

export function ParallaxSection({
  children,
  backgroundImage,
  speed = 0.3,
  className = "",
  overlay = true,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${speed * 100}px`, `${speed * 100}px`]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {backgroundImage && (
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ y, backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      {overlay && (
        <div className="absolute inset-0 bg-brand-dark/80" />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
