"use client";

import { useEffect, useRef } from "react";

type NetworkPoint = { x: number; y: number; radius: number; phase: number; drift: number };

const seeded = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

export function LivingNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points: NetworkPoint[] = Array.from({ length: 118 }, (_, index) => ({
      x: seeded(index + 2), y: seeded(index + 121), radius: 1 + seeded(index + 240) * 2.6, phase: seeded(index + 360) * Math.PI * 2, drift: 0.18 + seeded(index + 480) * 0.42,
    }));
    let width = 1;
    let height = 1;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const draw = (time: number) => {
      if (!visible) {
        frameRef.current = null;
        return;
      }
      const seconds = reducedMotion ? 0 : time / 1000;
      context.clearRect(0, 0, width, height);
      const rendered = points.map((point) => {
        const centerDistance = Math.abs(point.x - 0.5) + Math.abs(point.y - 0.5);
        const x = point.x * width + Math.sin(seconds * point.drift + point.phase) * 7;
        const y = point.y * height + Math.cos(seconds * point.drift * 0.8 + point.phase) * 7;
        const dx = x - pointerRef.current.x;
        const dy = y - pointerRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const repulsion = distance < 130 ? (130 - distance) / 130 : 0;
        return { x: x + (dx / distance) * repulsion * 14, y: y + (dy / distance) * repulsion * 14, radius: point.radius * (centerDistance < 0.55 ? 0.7 : 1) };
      });
      for (let first = 0; first < rendered.length; first += 1) {
        for (let second = first + 1; second < rendered.length; second += 1) {
          const dx = rendered[first].x - rendered[second].x;
          const dy = rendered[first].y - rendered[second].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 145) continue;
          context.strokeStyle = `rgba(22, 22, 22, ${Math.max(0.025, 0.13 - distance / 1800)})`;
          context.lineWidth = 0.65;
          context.beginPath();
          context.moveTo(rendered[first].x, rendered[first].y);
          context.lineTo(rendered[second].x, rendered[second].y);
          context.stroke();
        }
      }
      rendered.forEach((point) => {
        context.fillStyle = "rgba(22, 22, 22, 0.7)";
        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fill();
      });
      frameRef.current = window.requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && frameRef.current === null) frameRef.current = window.requestAnimationFrame(draw);
    }, { threshold: 0.01 });
    observer.observe(canvas);
    frameRef.current = window.requestAnimationFrame(draw);
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const leave = () => { pointerRef.current = { x: -1000, y: -1000 }; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      resizeObserver.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return <div className="living-network"><canvas ref={canvasRef} aria-hidden="true" /></div>;
}
