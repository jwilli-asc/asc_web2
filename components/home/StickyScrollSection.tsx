"use client";

import { FloatingShapes, lightShapes, darkShapes, creamShapes, type Shape } from "@/components/animations/FloatingShapes";

interface StickyScrollItem {
  id: string;
  content: React.ReactNode;
}

interface StickyScrollSectionProps {
  leftContent: React.ReactNode;
  items: StickyScrollItem[];
  theme?: "light" | "dark" | "cream";
  id?: string;
  shapes?: Shape[];
}

const themeStyles = {
  light: {
    bg: "bg-white",
    text: "text-brand-dark",
    shapes: lightShapes,
  },
  dark: {
    bg: "bg-brand-dark",
    text: "text-white",
    shapes: darkShapes,
  },
  cream: {
    bg: "bg-brand-cream",
    text: "text-brand-dark",
    shapes: creamShapes,
  },
};

export function StickyScrollSection({
  leftContent,
  items,
  theme = "light",
  id,
  shapes,
}: StickyScrollSectionProps) {
  const style = themeStyles[theme];
  const activeShapes = shapes ?? style.shapes;

  return (
    <section id={id} className={`relative ${style.bg} ${style.text}`}>
      <FloatingShapes shapes={activeShapes} mouseReactive />

      {/* Desktop: sticky left + scrolling right */}
      <div className="relative z-10 hidden lg:flex max-w-7xl mx-auto">
        {/* Left panel — sticky */}
        <div className="w-[40%] shrink-0">
          <div className="sticky top-0 h-screen flex items-center">
            <div className="px-8 py-16">
              {leftContent}
            </div>
          </div>
        </div>

        {/* Right panel — scrolling */}
        <div className="w-[60%] px-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="min-h-[80vh] flex items-center py-12"
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: stacked layout */}
      <div className="relative z-10 lg:hidden max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          {leftContent}
        </div>
        <div className="space-y-12">
          {items.map((item) => (
            <div key={item.id}>
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
