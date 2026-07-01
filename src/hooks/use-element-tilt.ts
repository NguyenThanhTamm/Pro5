"use client";

import { useState, useRef, useCallback } from "react";

export function useElementTilt() {
  const [coords, setCoords] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 0,
    glowY: 0,
    isHovered: false,
  });

  const elementRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = elementRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to the element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize coordinates: -1 to 1
    const nx = (x / width) * 2 - 1;
    const ny = (y / height) * 2 - 1;

    // Max rotation in degrees
    const maxRotate = 10;

    setCoords({
      rotateX: -ny * maxRotate,
      rotateY: nx * maxRotate,
      glowX: x,
      glowY: y,
      isHovered: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCoords({
      rotateX: 0,
      rotateY: 0,
      glowX: 0,
      glowY: 0,
      isHovered: false,
    });
  }, []);

  return {
    elementRef,
    handleMouseMove,
    handleMouseLeave,
    ...coords,
  };
}
