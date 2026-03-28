import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { facilities } from "@/lib/data/facilities";

export const metadata: Metadata = {
  title: "Facilities | Austin STEM Center",
  description:
    "Explore ASC's 30,000+ sq ft of hands-on learning space including our FIRST Arena, wood shop, metal shop, electronics lab, maker space, and teaching kitchen.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Our Facilities"
        subtitle="30,000+ sq ft of hands-on learning space, equipped for real-world making."
      />

      {/* Video/Tour placeholder */}
      <section className="py-16 px-6 bg-brand-cream">
        <div className="mx-auto max-w-4xl">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-brand-dark/10 border-2 border-dashed border-brand-gold/30 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🎥</div>
              <p className="text-brand-dark/60 font-ui text-sm">
                Virtual / Video Tour
              </p>
              <p className="text-brand-dark/40 font-ui text-xs mt-1">
                Drone footage or VR shop tour will be placed here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility detail sections */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl space-y-24">
          {facilities.map((facility, i) => {
            const isReversed = i % 2 === 1;
            return (
              <ScrollReveal key={facility.id}>
                <div
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    isReversed ? "md:direction-rtl" : ""
                  }`}
                >
                  <div className={isReversed ? "md:order-2" : ""}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                      <Image
                        src={facility.image}
                        alt={facility.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className={isReversed ? "md:order-1" : ""}>
                    <h2 className="text-3xl md:text-4xl font-heading text-brand-dark">
                      {facility.name}
                    </h2>
                    <div className="mt-2 h-1 w-12 bg-brand-gold rounded" />
                    <p className="mt-6 font-body text-brand-dark/70 leading-relaxed">
                      {facility.description}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {facility.equipment.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 font-ui text-sm text-brand-dark/80"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Student Project Gallery placeholder */}
      <section className="py-24 px-6 bg-brand-cream">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Student Project Gallery"
            subtitle="See what students have built and created at ASC."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden"
              >
                <Image
                  src="/placeholder.svg"
                  alt={`Student project ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
