import { stats } from "@/lib/data/stats";
import { testimonials } from "@/lib/data/testimonials";
import { StatCounter } from "@/components/ui/StatCounter";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FloatingShapes, type Shape } from "@/components/animations/FloatingShapes";

// Denser shape set for the impact section — more geometric presence
const impactShapes: Shape[] = [
  { type: "circle", size: 80, color: "var(--brand-gold)", x: 5, y: 15, opacity: 0.1, driftDuration: 14 },
  { type: "polygon", size: 55, color: "var(--prog-teal)", x: 88, y: 10, opacity: 0.09, driftDuration: 12 },
  { type: "square", size: 35, color: "var(--brand-red)", x: 78, y: 75, opacity: 0.07, rotation: 45, driftDuration: 16 },
  { type: "circle", size: 25, color: "var(--brand-gold)", x: 15, y: 85, opacity: 0.08, driftDuration: 10 },
  { type: "square", size: 45, color: "var(--prog-teal)", x: 50, y: 5, opacity: 0.06, rotation: 20, driftDuration: 15 },
  { type: "polygon", size: 30, color: "var(--brand-gold)", x: 35, y: 90, opacity: 0.07, driftDuration: 13 },
  { type: "circle", size: 20, color: "var(--brand-red)", x: 92, y: 50, opacity: 0.06, driftDuration: 11 },
];

export function ImpactSticky() {
  const featured = testimonials.slice(0, 2);

  return (
    <section id="impact" className="relative bg-brand-dark py-20 px-6 overflow-hidden">
      <FloatingShapes shapes={impactShapes} mouseReactive />

      {/* Geometric line accents — thin angled lines for depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-full h-full" preserveAspectRatio="none">
          <line x1="0%" y1="30%" x2="25%" y2="0%" stroke="var(--brand-gold)" strokeWidth="0.5" opacity="0.08" />
          <line x1="75%" y1="100%" x2="100%" y2="60%" stroke="var(--prog-teal)" strokeWidth="0.5" opacity="0.06" />
          <line x1="40%" y1="100%" x2="60%" y2="0%" stroke="var(--brand-gold)" strokeWidth="0.3" opacity="0.05" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-heading text-white leading-none">
              Our Impact
            </h2>
            {/* Geometric accent — diamond + line */}
            <div className="flex items-center justify-center gap-3 mt-4 mb-4">
              <div className="w-12 h-px bg-brand-gold/40" />
              <div className="w-2.5 h-2.5 rotate-45 border border-brand-gold/60" />
              <div className="w-12 h-px bg-brand-gold/40" />
            </div>
            <p className="text-white/70 font-body leading-relaxed max-w-md mx-auto">
              Measurable outcomes. Real-world skills. Community change.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats row — geometric bordered cells with corner accents */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden mb-16">
          {/* Corner brackets on the stats grid */}
          <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-brand-gold/30 rounded-tl-lg z-10" />
          <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-brand-gold/30 rounded-tr-lg z-10" />
          <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-prog-teal/30 rounded-bl-lg z-10" />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-prog-teal/30 rounded-br-lg z-10" />
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="bg-brand-dark py-8 px-4">
                <StatCounter {...stat} />
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((testimonial, i) => (
            <ScrollReveal key={testimonial.id} delay={i * 0.15}>
              <div className="relative rounded-2xl bg-white/5 border border-white/10 p-8 h-full group hover:border-white/20 transition-colors duration-300">
                {/* Geometric corner accents — all four corners */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-brand-gold/20 rounded-tl-lg transition-all duration-300 group-hover:w-10 group-hover:h-10 group-hover:border-brand-gold/40" />
                <div className="absolute top-3 right-3 w-8 h-8 border-t border-r border-prog-teal/20 rounded-tr-lg transition-all duration-300 group-hover:w-10 group-hover:h-10 group-hover:border-prog-teal/40" />
                <div className="absolute bottom-3 left-3 w-8 h-8 border-b border-l border-prog-teal/20 rounded-bl-lg transition-all duration-300 group-hover:w-10 group-hover:h-10 group-hover:border-prog-teal/40" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-brand-gold/20 rounded-br-lg transition-all duration-300 group-hover:w-10 group-hover:h-10 group-hover:border-brand-gold/40" />

                <blockquote className="text-lg italic text-white/90 font-body leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  {/* Geometric avatar — hexagonal feel with double ring */}
                  <div className="relative w-11 h-11 rounded-full bg-brand-gold/15 flex items-center justify-center ring-1 ring-brand-gold/30">
                    <div className="absolute inset-[-3px] rounded-full border border-dashed border-brand-gold/15" />
                    <span className="text-brand-gold font-heading text-lg">
                      {testimonial.attribution[0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-brand-gold font-ui font-semibold">
                      {testimonial.attribution}
                    </p>
                    <p className="text-white/50 font-ui text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
