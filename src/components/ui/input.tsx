"use client";

import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  glowColor?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ glowColor = "rgba(6, 182, 212, 0.4)", className = "", ...props }, ref) => {
    return (
      <div className="relative group w-full">
        <input
          ref={ref}
          className={`w-full px-5 py-3 rounded-full bg-white/[0.02] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none transition-all duration-300 backdrop-blur-md text-sm focus:border-cyan-500/50 ${className}`}
          style={
            {
              "--focus-glow": glowColor,
            } as React.CSSProperties
          }
          {...props}
        />
        {/* Ambient background glow ring when focused (group focus) */}
        <div
          className="absolute inset-0 rounded-full -z-10 opacity-0 group-focus-within:opacity-100 blur-[8px] transition-all duration-300 pointer-events-none"
          style={{
            boxShadow: `0 0 16px ${glowColor}`,
          }}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
