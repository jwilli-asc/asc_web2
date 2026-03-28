"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { FloatingShapes, heroShapes } from "@/components/animations/FloatingShapes";

export function HeroSection() {
  const words = SITE.tagline.split(" ");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-blue via-[#3a5270] to-brand-dark">
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 z-[1]">
        <FloatingShapes shapes={heroShapes} mouseReactive />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
        {/* Logo entrance */}
        <motion.img
          src="/images/logos/asc-vertical.png"
          alt="Austin STEM Center"
          className="mx-auto h-24 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {/* Staggered word reveal */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading text-white leading-none">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.25em]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3 + i * 0.08,
                ease: "easeOut",
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="mt-6 text-lg sm:text-xl text-white/80 font-body max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {SITE.description}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <Button href="/programs" size="lg">
            Explore Programs
          </Button>
          <Button
            href="/contact"
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-brand-dark"
          >
            Schedule a Visit
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
