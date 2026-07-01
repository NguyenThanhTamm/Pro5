"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/theme-context";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colorDark: string;
  colorLight: string;
  alphaDark: number;
  alphaLight: number;
}

export function AnimatedBg() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const particleCount = 50;
    const colorsDark = ["#8b5cf6", "#06b6d4", "#6366f1"]; // Violet, Cyan, Indigo
    const colorsLight = ["#6d28d9", "#0284c7", "#4f46e5"]; // Deep Violet, Sky Blue, Royal Indigo

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const radius = Math.random() * 1.5 + 0.6;
        const colorIdx = Math.floor(Math.random() * colorsDark.length);
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius,
          colorDark: colorsDark[colorIdx],
          colorLight: colorsLight[colorIdx],
          alphaDark: Math.random() * 0.45 + 0.15,
          alphaLight: Math.random() * 0.25 + 0.08, // Lighter alpha for clean light mode
        });
      }
    };

    const drawGradientBg = (isDark: boolean) => {
      // Draw background color
      ctx.fillStyle = isDark ? "#030014" : "#f8fafc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create glowing ambient mesh using radial gradients
      const glowCenters = isDark
        ? [
            { x: canvas.width * 0.2, y: canvas.height * 0.2, r: canvas.width * 0.4, color: "rgba(139, 92, 246, 0.08)" },
            { x: canvas.width * 0.8, y: canvas.height * 0.7, r: canvas.width * 0.5, color: "rgba(6, 182, 212, 0.06)" },
            { x: canvas.width * 0.5, y: canvas.height * 0.5, r: canvas.width * 0.45, color: "rgba(99, 102, 241, 0.05)" },
          ]
        : [
            { x: canvas.width * 0.2, y: canvas.height * 0.2, r: canvas.width * 0.35, color: "rgba(139, 92, 246, 0.04)" },
            { x: canvas.width * 0.8, y: canvas.height * 0.6, r: canvas.width * 0.4, color: "rgba(2, 132, 199, 0.03)" },
            { x: canvas.width * 0.5, y: canvas.height * 0.5, r: canvas.width * 0.35, color: "rgba(79, 70, 229, 0.03)" },
          ];

      glowCenters.forEach((glow) => {
        const gradient = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.r);
        gradient.addColorStop(0, glow.color);
        gradient.addColorStop(1, isDark ? "rgba(3, 0, 20, 0)" : "rgba(248, 250, 252, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });
    };

    const animate = () => {
      const isDark = themeRef.current === "dark";
      drawGradientBg(isDark);

      // Render and update particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundary
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? p.colorDark : p.colorLight;
        ctx.globalAlpha = isDark ? p.alphaDark : p.alphaLight;
        
        if (isDark) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.colorDark;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // reset
        ctx.globalAlpha = 1.0; // reset
      });

      // Draw connection lines
      const lineOpacityFactor = isDark ? 1.0 : 0.4;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const opacity = 0.08 * (1 - dist / 120) * lineOpacityFactor;
            ctx.strokeStyle = isDark
              ? `rgba(139, 92, 246, ${opacity})`
              : `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw connections with mouse
        if (mouseRef.current.active) {
          const dx = particles[i].x - mouseRef.current.x;
          const dy = particles[i].y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            const opacity = 0.12 * (1 - dist / 180) * lineOpacityFactor;
            ctx.strokeStyle = isDark
              ? `rgba(6, 182, 212, ${opacity})`
              : `rgba(2, 132, 199, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-50 pointer-events-none w-full h-full block"
    />
  );
}
