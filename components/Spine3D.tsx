"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight 3D spine rendered on a 2D canvas (no WebGL / no libraries).
 * Vertebrae are built from shaded ellipsoids, projected with a tiny perspective
 * camera, depth-sorted each frame, and gently rotate / follow the pointer.
 */

type Part = { x: number; y: number; z: number; r: number; flat: number; kind: "bone" | "disc" | "process" };

function buildSpine(): Part[] {
  const parts: Part[] = [];
  const N = 22;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const y = -1.05 + t * 2.1;
    // S-curve: cervical lordosis, thoracic kyphosis, lumbar lordosis (z = depth)
    const z = 0.16 * Math.sin(t * Math.PI * 2.1 + 0.25) - 0.04;
    const s = 0.036 + 0.05 * Math.pow(t, 1.15); // vertebrae grow toward the lumbar spine
    parts.push({ x: 0, y, z, r: s * 1.25, flat: 0.62, kind: "bone" });
    // spinous process (points backward)
    parts.push({ x: 0, y: y + s * 0.35, z: z - s * 2.1, r: s * 0.55, flat: 0.8, kind: "process" });
    // transverse processes
    parts.push({ x: s * 1.75, y, z: z - s * 0.7, r: s * 0.45, flat: 0.75, kind: "process" });
    parts.push({ x: -s * 1.75, y, z: z - s * 0.7, r: s * 0.45, flat: 0.75, kind: "process" });
    if (i < N - 1) {
      const t2 = (i + 1) / (N - 1);
      const y2 = -1.05 + t2 * 2.1;
      const z2 = 0.16 * Math.sin(t2 * Math.PI * 2.1 + 0.25) - 0.04;
      parts.push({ x: 0, y: (y + y2) / 2, z: (z + z2) / 2, r: s * 1.15, flat: 0.32, kind: "disc" });
    }
  }
  // sacrum
  parts.push({ x: 0, y: 1.2, z: -0.02, r: 0.13, flat: 0.9, kind: "bone" });
  parts.push({ x: 0, y: 1.36, z: -0.07, r: 0.08, flat: 0.9, kind: "bone" });
  return parts;
}

const PALETTE = {
  bone: ["#ffffff", "#e3ebe5", "#9fb5ab"],
  process: ["#f7faf8", "#d4e0d8", "#8ea89d"],
  disc: ["#9ee3e6", "#33a9b1", "#1f6b70"],
};

export default function Spine3D({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parts = buildSpine();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let angle = 0.6, tilt = 0.08;
    let targetX = 0, targetY = 0, mx = 0, my = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mx += (targetX - mx) * 0.05;
      my += (targetY - my) * 0.05;
      const a = angle + mx * 0.6;
      const b = tilt + my * 0.12;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const scale = Math.min(h / 3.1, w / 1.3);
      const cx = w / 2, cy = h / 2 - h * 0.02;
      const f = 3.2;

      const projected = parts.map((p) => {
        const x1 = p.x * ca + p.z * sa;
        const z1 = -p.x * sa + p.z * ca;
        const y2 = p.y * cb - z1 * sb;
        const z2 = p.y * sb + z1 * cb;
        const k = f / (f + z2);
        return { p, sx: cx + x1 * scale * k, sy: cy + y2 * scale * k, sr: p.r * scale * k, z: z2 };
      });
      projected.sort((A, B) => B.z - A.z);

      // soft spinal cord glow behind everything
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = "#33a9b1";
      ctx.lineWidth = Math.max(2, scale * 0.02);
      ctx.beginPath();
      projected
        .filter((q) => q.p.kind === "bone")
        .sort((A, B) => A.p.y - B.p.y)
        .forEach((q, i) => (i ? ctx.lineTo(q.sx, q.sy) : ctx.moveTo(q.sx, q.sy)));
      ctx.stroke();
      ctx.restore();

      for (const q of projected) {
        const [hi, mid, lo] = PALETTE[q.p.kind];
        const rx = q.sr * (q.p.kind === "disc" ? 1.05 : 1.15);
        const ry = q.sr * q.p.flat;
        const g = ctx.createRadialGradient(q.sx - rx * 0.35, q.sy - ry * 0.45, rx * 0.05, q.sx, q.sy, rx * 1.05);
        g.addColorStop(0, hi);
        g.addColorStop(0.55, mid);
        g.addColorStop(1, lo);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(q.sx, q.sy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (visible) {
        angle += 0.0045;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (reduce) {
      draw();
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} role="img" aria-label="Rotating 3D model of the human spine" />;
}
