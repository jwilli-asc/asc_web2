"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function VideoSection() {
  return (
    <section className="py-24 px-6 bg-brand-cream">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark">
              Our Story
            </h2>
            <div className="w-16 h-1 bg-brand-gold mt-4 mb-6 mx-auto" />
            <p className="text-brand-dark/70 font-body max-w-2xl mx-auto leading-relaxed">
              See how Austin STEM Center is building the future of hands-on
              learning — from the shop floor to the competition arena.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://player.vimeo.com/video/1147818209?title=0&byline=0&portrait=0"
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{ border: 0 }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
