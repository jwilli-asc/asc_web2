"use client";

import { Button } from "@/components/ui/Button";
import { FloatingShapes, darkShapes } from "@/components/animations/FloatingShapes";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const actions = [
  {
    title: "Join Our Newsletter",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="6" y="12" width="36" height="24" rx="3" />
        <path d="M6 15l18 12 18-12" />
      </svg>
    ),
    href: "/get-involved",
  },
  {
    title: "Enroll a Student",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M24 4L4 14l20 10 20-10L24 4z" />
        <path d="M4 14v14l20 10" />
        <path d="M44 14v14l-20 10" />
        <line x1="44" y1="14" x2="44" y2="28" />
      </svg>
    ),
    href: "/programs",
  },
  {
    title: "Volunteer or Mentor",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M18 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
        <path d="M30 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
        <path d="M6 40v-4a8 8 0 0 1 8-8h4" />
        <path d="M42 40v-4a8 8 0 0 0-8-8h-4" />
        <path d="M24 28v12" />
        <path d="M18 34h12" />
      </svg>
    ),
    href: "/get-involved",
  },
  {
    title: "Partner With Us",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="8" y="16" width="32" height="24" rx="2" />
        <path d="M8 16l6-8h20l6 8" />
        <path d="M24 24v8" />
        <path d="M20 28h8" />
      </svg>
    ),
    href: "/get-involved",
  },
  {
    title: "Sponsor or Donate",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M24 42s-16-9.6-16-21.6C8 12.8 13.4 8 20 8c3.6 0 6.4 2 4 4 4s4-2 4-4c6.6 0 12 4.8 12 12.4C40 32.4 24 42 24 42z" />
      </svg>
    ),
    href: "/get-involved",
  },
];

export function GetInvolvedSection() {
  return (
    <section className="relative py-24 px-6 bg-brand-dark overflow-hidden">
      <FloatingShapes shapes={darkShapes} mouseReactive />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-heading text-white">
            Get Involved
          </h2>
          <div className="w-16 h-1 bg-brand-gold mt-4 mb-4 mx-auto" />
          <p className="text-white/60 font-body mb-12">
            Join Austin&apos;s Hands-On Learning Community
          </p>
        </ScrollReveal>

        {/* Horizontal icon row */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-12">
          {actions.map((action, i) => (
            <ScrollReveal key={action.title} delay={i * 0.1}>
              <a
                href={action.href}
                className="group flex flex-col items-center gap-3 w-24"
              >
                <div className="w-16 h-16 rounded-full border-2 border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold/10 group-hover:border-brand-gold transition-all duration-300">
                  {action.icon}
                </div>
                <span className="text-white/80 font-ui text-xs text-center leading-tight group-hover:text-white transition-colors">
                  {action.title}
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.5}>
          <Button href="/get-involved" size="lg">
            Support Our Mission
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
