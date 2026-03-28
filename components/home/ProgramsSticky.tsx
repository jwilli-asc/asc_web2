import { programs } from "@/lib/data/programs";
import { Button } from "@/components/ui/Button";
import { StickyScrollSection } from "./StickyScrollSection";

function LeftPanel() {
  return (
    <div>
      <h2 className="text-4xl sm:text-5xl font-heading text-brand-dark leading-none">
        Programs
      </h2>
      <div className="w-16 h-1 bg-brand-gold mt-4 mb-6" />
      <p className="text-brand-dark/70 font-body leading-relaxed max-w-sm">
        Hands-on experiences in science, art, engineering, and creative
        exploration that turn questions into joyful discovery.
      </p>
      <div className="mt-8">
        <Button href="/programs">View All Programs</Button>
      </div>
    </div>
  );
}

function ProgramCard({ program }: { program: (typeof programs)[number] }) {
  return (
    <div className="w-full">
      <div className="rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
        {/* Image placeholder */}
        <div className="aspect-video bg-brand-dark/5 flex items-center justify-center">
          <span className="text-brand-dark/30 font-ui text-sm">
            {program.name} Image
          </span>
        </div>
        <div className="p-6">
          {/* Accent color bar */}
          <div
            className="w-12 h-1 rounded mb-4"
            style={{ backgroundColor: program.accent }}
          />
          <h3 className="text-2xl font-heading text-brand-dark">
            {program.name}
          </h3>
          <p className="mt-3 text-brand-dark/70 font-body leading-relaxed">
            {program.description}
          </p>
          {program.subprograms && program.subprograms.length > 0 && (
            <ul className="mt-4 space-y-2">
              {program.subprograms.map((sub) => (
                <li
                  key={sub.name}
                  className="flex items-start gap-2 text-sm text-brand-dark/60 font-ui"
                >
                  <span
                    className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: program.accent }}
                  />
                  <span>
                    <strong className="text-brand-dark/80">{sub.name}</strong> —{" "}
                    {sub.description}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6">
            <Button href={program.cta.href} variant="secondary">
              {program.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProgramsSticky() {
  return (
    <StickyScrollSection
      id="programs"
      theme="light"
      leftContent={<LeftPanel />}
      items={programs.map((program) => ({
        id: program.id,
        content: <ProgramCard program={program} />,
      }))}
    />
  );
}
