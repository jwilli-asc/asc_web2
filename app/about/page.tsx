import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { team } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "About Us | Austin STEM Center",
  description:
    "Learn about Austin STEM Center's mission, team, and approach to hands-on STEM education.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="At the Austin STEM Center (ASC), we create the space and opportunity for learning to leave the classroom and come to life in the real world."
      />

      {/* Mission & Vision — video background + text overlay */}
      <section className="relative overflow-hidden">
        {/* Video background — autoplay, loop, muted */}
        <div className="absolute inset-0">
          <iframe
            src="https://player.vimeo.com/video/1147818209?background=1&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full min-h-full"
            allow="autoplay; fullscreen"
            style={{ border: 0 }}
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-brand-dark/70" />
          {/* Geometric line accents */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <line x1="0%" y1="20%" x2="30%" y2="0%" stroke="var(--brand-gold)" strokeWidth="0.5" opacity="0.12" />
            <line x1="70%" y1="100%" x2="100%" y2="70%" stroke="var(--prog-teal)" strokeWidth="0.5" opacity="0.1" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <ScrollReveal direction="left">
              <div className="space-y-5 text-lg leading-relaxed">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-px bg-brand-gold/50" />
                  <span className="font-ui text-brand-gold text-xs font-semibold tracking-widest uppercase">Our Mission</span>
                </div>
                <p className="font-body text-white/85">
                  ASC is a nonprofit innovation hub partnered with ATX Robotics
                  Inc. We bring together schools, companies, and communities to
                  develop talent and address genuine problems through hands-on,
                  applied learning connected to real challenges.
                </p>
                <p className="font-body text-white/85">
                  Our facility includes an in-house FIRST Robotics arena,
                  fabrication labs, and learning environments focused on robotics,
                  engineering, manufacturing, and emerging technologies. We are a
                  support community for skill-building and career pathway
                  exploration.
                </p>
                <div className="pt-4">
                  <Button href="/get-involved" variant="primary">
                    Donate Here
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Stats column — geometric grid */}
            <ScrollReveal direction="right">
              <div className="relative grid grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
                <div className="absolute -top-1 -left-1 w-5 h-5 border-t-2 border-l-2 border-brand-gold/30 rounded-tl-lg z-10" />
                <div className="absolute -top-1 -right-1 w-5 h-5 border-t-2 border-r-2 border-brand-gold/30 rounded-tr-lg z-10" />
                <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-2 border-l-2 border-prog-teal/30 rounded-bl-lg z-10" />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-2 border-r-2 border-prog-teal/30 rounded-br-lg z-10" />
                {[
                  { value: "30,000+", label: "Sq Ft Facility" },
                  { value: "50+", label: "Machines & Tools" },
                  { value: "6", label: "Specialized Labs" },
                  { value: "15+", label: "Programs Offered" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-brand-dark/60 backdrop-blur-sm py-8 px-4 text-center">
                    <div className="text-3xl md:text-4xl font-heading text-white">{stat.value}</div>
                    <div className="mt-2 text-white/60 font-ui font-medium text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Photo Gallery Placeholder */}
      <section className="py-16 px-6 bg-brand-cream">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src="/placeholder.svg"
                  alt={`ASC Gallery ${i}`}
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="What Makes Us Different" />
          <div className="grid md:grid-cols-2 gap-12 mt-8">
            <ScrollReveal direction="left">
              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200">
                <h3 className="text-2xl font-heading text-brand-dark mb-4">
                  Traditional STEM Education
                </h3>
                <ul className="space-y-3 font-body text-brand-dark/70">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-red mt-1">&#10005;</span>
                    Classroom-bound, theory-heavy instruction
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-red mt-1">&#10005;</span>
                    Limited access to professional-grade equipment
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-red mt-1">&#10005;</span>
                    Disconnected from real career pathways
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-red mt-1">&#10005;</span>
                    One-size-fits-all curriculum
                  </li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="p-8 rounded-2xl bg-brand-blue/5 border border-brand-blue/20">
                <h3 className="text-2xl font-heading text-brand-blue mb-4">
                  The ASC Approach
                </h3>
                <ul className="space-y-3 font-body text-brand-dark/70">
                  <li className="flex items-start gap-3">
                    <span className="text-prog-teal mt-1">&#10003;</span>
                    Hands-on learning in real labs and shops
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-prog-teal mt-1">&#10003;</span>
                    Industry-grade CNC, lasers, 3D printers, robotics
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-prog-teal mt-1">&#10003;</span>
                    Direct connection to careers and industry partners
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-prog-teal mt-1">&#10003;</span>
                    Adaptive programs for all ages and skill levels
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 px-6 bg-brand-cream">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Meet the Team"
            subtitle="Our team brings together leadership in robotics, engineering, education, design, and workforce development."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.05}>
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 bg-white">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-heading text-lg text-brand-dark">
                    {member.name}
                  </h3>
                  <p className="text-sm font-ui text-brand-dark/60">
                    {member.role}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners placeholder */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading
            title="Partners & Advisory Committee"
            subtitle="We work alongside industry leaders, educators, and community organizations to deliver impactful STEM experiences."
          />
          <p className="text-brand-dark/60 font-body">
            Partner logos and advisory committee details coming soon.
          </p>
        </div>
      </section>
    </>
  );
}
