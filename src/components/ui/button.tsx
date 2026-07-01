"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glass" | "neon";
  glowColor?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  glowColor = "rgba(139, 92, 246, 0.4)",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMouseClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = {
      id: Date.now(),
      x,
      y,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    if (props.onClick) props.onClick(e);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] border border-violet-500/30";
      case "secondary":
        return "bg-white/10 hover:bg-white/15 text-white border border-white/10 backdrop-blur-md";
      case "glass":
        return "bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-white/[0.15] backdrop-blur-xl shadow-inner";
      case "neon":
        return "bg-transparent text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/10 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)]";
      default:
        return "";
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleMouseClick}
      className={`relative overflow-hidden px-6 py-3 rounded-full font-medium transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${getVariantStyles()} ${className}`}
      {...props}
    >
      {/* Glow highlight on hover (for premium feel) */}
      <span
        className="absolute inset-0 w-full h-full opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full blur-md"
        style={{
          boxShadow: `inset 0 0 20px ${glowColor}`,
        }}
      />

      {/* Ripple render */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/20 pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-ripple"
          style={{
            top: ripple.y,
            left: ripple.x,
            width: "150px",
            height: "150px",
          }}
        />
      ))}

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
