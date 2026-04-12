"use client";

import { useEffect, useRef, useCallback } from "react";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const DESKTOP_SPACING = 35;
const MOBILE_SPACING = 55;
const MOBILE_BREAKPOINT = 768;
const DOT_RADIUS = 1.2;
const DOT_COLOR = "rgb(148, 163, 184)";
const BASE_OPACITY = 0.1;
const AMPLITUDE = 0.08;
const SPEED = 0.001;
const FREQUENCY = 0.012;
const RESIZE_DEBOUNCE_MS = 200;

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Dot {
  x: number;
  y: number;
  dist: number;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const dotsRef = useRef<Dot[]>([]);

  const calculateDots = useCallback(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const spacing = width < MOBILE_BREAKPOINT ? MOBILE_SPACING : DESKTOP_SPACING;
    const centerX = width / 2;
    const centerY = height / 2;
    const dots: Dot[] = [];

    for (let x = spacing / 2; x < width; x += spacing) {
      for (let y = spacing / 2; y < height; y += spacing) {
        const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
        dots.push({ x, y, dist });
      }
    }

    dotsRef.current = dots;
  }, []);

  const draw = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = DOT_COLOR;

    const dots = dotsRef.current;
    const radius = DOT_RADIUS * dpr;
    const twoPi = Math.PI * 2;

    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const opacity =
        BASE_OPACITY + AMPLITUDE * Math.sin(time * SPEED + dot.dist * FREQUENCY);
      ctx.globalAlpha = Math.max(0, opacity);
      ctx.beginPath();
      ctx.arc(dot.x * dpr, dot.y * dpr, radius, 0, twoPi);
      ctx.fill();
    }

    animationRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      calculateDots();
    };

    resize();
    animationRef.current = requestAnimationFrame(draw);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, RESIZE_DEBOUNCE_MS);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationRef.current);
      } else {
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(animationRef.current);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [calculateDots, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
