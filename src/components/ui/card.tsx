"use client";

import React from "react";
import { useElementTilt } from "@/hooks/use-element-tilt";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
  children: React.ReactNode;
}

export function Card({
  glowColor = "rgba(139, 92, 246, 0.15)", // Default: purple glow
  children,
  className = "",
  ...props
}: CardProps) {
  const {
    elementRef,
    handleMouseMove,
    handleMouseLeave,
    rotateX,
    rotateY,
    glowX,
    glowY,
    isHovered,
  } = useElementTilt();

  return (
    <div
      ref={elementRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-3xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-xl transition-all duration-300 ease-out overflow-hidden ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: isHovered ? "none" : "transform 0.5s ease-out, border-color 0.3s, shadow 0.3s",
      }}
      {...props}
    >
      {/* Dynamic spotlight glow background */}
      <div
        className="absolute pointer-events-none rounded-full blur-[80px] transition-opacity duration-300"
        style={{
          width: "250px",
          height: "250px",
          top: `${glowY - 125}px`,
          left: `${glowX - 125}px`,
          background: glowColor,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Internal highlight ring around border */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl border border-white/[0.04] transition-opacity duration-300"
        style={{
          background: isHovered
            ? `radial-gradient(120px circle at ${glowX}px ${glowY}px, rgba(255, 255, 255, 0.08), transparent)`
            : "none",
        }}
      />

      {/* Card Content wrapper */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
