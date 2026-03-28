"use client";

import { useEffect, useRef } from "react";

export interface Shape {
  type: "circle" | "square" | "polygon";
  size: number;
  color: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  opacity?: number;
  blur?: number;
  rotation?: number;
  driftDuration?: number; // seconds
}

interface FloatingShapesProps {
  shapes: Shape[];
  mouseReactive?: boolean;
  className?: string;
}

export function FloatingShapes({
  shapes,
  mouseReactive = false,
  className = "",
}: FloatingShapesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mouseReactive) return;
    const el = containerRef.current;
    if (!el) return;

    // Skip mouse tracking on touch devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mouse-x", `${x}`);
      el.style.setProperty("--mouse-y", `${y}`);
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [mouseReactive]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={
        {
          "--mouse-x": "50",
          "--mouse-y": "50",
        } as React.CSSProperties
      }
    >
      {shapes.map((shape, i) => (
        <ShapeElement key={i} shape={shape} index={i} mouseReactive={mouseReactive} />
      ))}
    </div>
  );
}

function ShapeElement({
  shape,
  index,
  mouseReactive,
}: {
  shape: Shape;
  index: number;
  mouseReactive: boolean;
}) {
  const {
    type,
    size,
    color,
    x,
    y,
    opacity = 0.15,
    blur = 0,
    rotation = 0,
    driftDuration = 10,
  } = shape;

  const driftName = `drift-${index}`;

  const baseStyle: React.CSSProperties = {
    position: "absolute",
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    height: size,
    opacity,
    filter: blur ? `blur(${blur}px)` : undefined,
    transform: `rotate(${rotation}deg)`,
    willChange: "transform",
    animation: `${driftName} ${driftDuration}s ease-in-out infinite`,
    ...(mouseReactive
      ? {
          translate: `calc((var(--mouse-x) - 50) * ${0.1 + index * 0.02}px) calc((var(--mouse-y) - 50) * ${0.1 + index * 0.02}px)`,
        }
      : {}),
  };

  // Generate unique keyframes per shape
  const dx = 8 + (index % 3) * 6;
  const dy = 6 + (index % 4) * 5;
  const keyframes = `
    @keyframes ${driftName} {
      0%, 100% { transform: rotate(${rotation}deg) translate(0, 0); }
      25% { transform: rotate(${rotation}deg) translate(${dx}px, -${dy}px); }
      50% { transform: rotate(${rotation}deg) translate(-${dy}px, ${dx}px); }
      75% { transform: rotate(${rotation}deg) translate(${dy}px, ${dx}px); }
    }
  `;

  const shapeContent = () => {
    switch (type) {
      case "circle":
        return (
          <div
            style={{
              ...baseStyle,
              borderRadius: "50%",
              border: `1.5px solid ${color}`,
            }}
          />
        );
      case "square":
        return (
          <div
            style={{
              ...baseStyle,
              border: `1.5px solid ${color}`,
              borderRadius: 4,
            }}
          />
        );
      case "polygon":
        return (
          <svg
            style={baseStyle}
            viewBox="0 0 50 50"
            fill="none"
          >
            <path
              d="M25 5 L45 18 L39 42 L11 42 L5 18 Z"
              stroke={color}
              strokeWidth="1.5"
            />
          </svg>
        );
    }
  };

  return (
    <>
      <style>{keyframes}</style>
      {shapeContent()}
    </>
  );
}

// Preset shape configurations for each section theme
export const heroShapes: Shape[] = [
  { type: "circle", size: 60, color: "var(--brand-gold)", x: 10, y: 15, opacity: 0.12, driftDuration: 12 },
  { type: "square", size: 40, color: "var(--brand-red)", x: 85, y: 25, opacity: 0.1, rotation: 45, driftDuration: 14 },
  { type: "polygon", size: 50, color: "var(--prog-teal)", x: 70, y: 70, opacity: 0.08, driftDuration: 16 },
  { type: "circle", size: 30, color: "var(--brand-gold)", x: 25, y: 80, opacity: 0.1, driftDuration: 10 },
  { type: "square", size: 35, color: "var(--prog-teal)", x: 50, y: 10, opacity: 0.08, rotation: 20, driftDuration: 13 },
];

export const lightShapes: Shape[] = [
  { type: "circle", size: 50, color: "var(--brand-blue)", x: 5, y: 20, opacity: 0.08, driftDuration: 11 },
  { type: "square", size: 35, color: "var(--brand-gold)", x: 90, y: 60, opacity: 0.06, rotation: 30, driftDuration: 15 },
  { type: "polygon", size: 40, color: "var(--brand-red)", x: 80, y: 10, opacity: 0.05, driftDuration: 13 },
];

export const darkShapes: Shape[] = [
  { type: "circle", size: 70, color: "var(--brand-gold)", x: 8, y: 30, opacity: 0.1, driftDuration: 14 },
  { type: "polygon", size: 45, color: "var(--prog-teal)", x: 85, y: 15, opacity: 0.08, driftDuration: 12 },
  { type: "square", size: 30, color: "var(--brand-red)", x: 75, y: 75, opacity: 0.06, rotation: 45, driftDuration: 16 },
  { type: "circle", size: 25, color: "var(--brand-gold)", x: 20, y: 85, opacity: 0.08, driftDuration: 10 },
];

export const creamShapes: Shape[] = [
  { type: "circle", size: 55, color: "var(--brand-blue)", x: 90, y: 20, opacity: 0.07, driftDuration: 13 },
  { type: "square", size: 40, color: "var(--brand-gold)", x: 5, y: 70, opacity: 0.06, rotation: 15, driftDuration: 11 },
  { type: "polygon", size: 35, color: "var(--brand-red)", x: 70, y: 85, opacity: 0.05, driftDuration: 15 },
];
