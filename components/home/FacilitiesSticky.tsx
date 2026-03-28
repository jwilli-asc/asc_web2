import { facilities } from "@/lib/data/facilities";
import { Button } from "@/components/ui/Button";
import { StickyScrollSection } from "./StickyScrollSection";

function LeftPanel() {
  return (
    <div>
      <h2 className="text-4xl sm:text-5xl font-heading text-brand-dark leading-none">
        Explore Our Spaces
      </h2>
      <div className="w-16 h-1 bg-brand-gold mt-4 mb-6" />
      <p className="text-brand-dark/70 font-body leading-relaxed max-w-sm">
        Over 30,000 square feet of workshop, lab, and arena space equipped with
        professional-grade tools and machines.
      </p>
      <div className="mt-8">
        <Button href="/contact" variant="secondary">
          Schedule a Tour
        </Button>
      </div>
    </div>
  );
}

function FacilityCard({
  facility,
}: {
  facility: (typeof facilities)[number];
}) {
  return (
    <div className="w-full">
      <div className="rounded-2xl overflow-hidden bg-white border border-brand-dark/10 shadow-sm">
        {/* Image placeholder */}
        <div className="aspect-video bg-brand-dark/5 flex items-center justify-center">
          <span className="text-brand-dark/30 font-ui text-sm">
            {facility.name} Image
          </span>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-heading text-brand-dark">
            {facility.name}
          </h3>
          <p className="mt-3 text-brand-dark/70 font-body leading-relaxed">
            {facility.description}
          </p>
          {/* Equipment tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {facility.equipment.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue font-ui text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FacilitiesSticky() {
  return (
    <StickyScrollSection
      id="facilities"
      theme="cream"
      leftContent={<LeftPanel />}
      items={facilities.map((facility) => ({
        id: facility.id,
        content: <FacilityCard facility={facility} />,
      }))}
    />
  );
}
