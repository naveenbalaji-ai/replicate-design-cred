import { useEffect, useRef } from "react";

const TRAIL = 20;
const LIME_R = 226, LIME_G = 244, LIME_B = 76;

export function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });
  const pos = useRef({ x: -999, y: -999 });
  const trail = useRef<{ x: number; y: number }[]>([]);
  const raf = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // lerp toward real mouse
      pos.current.x += (mouse.current.x - pos.current.x) * 0.15;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.15;

      trail.current.unshift({ x: pos.current.x, y: pos.current.y });
      if (trail.current.length > TRAIL) trail.current.length = TRAIL;

      if (trail.current.length < 2) {
        raf.current = requestAnimationFrame(draw);
        return;
      }

      // single smooth stroke along the trail
      ctx.beginPath();
      ctx.moveTo(trail.current[0].x, trail.current[0].y);
      for (let i = 1; i < trail.current.length - 1; i++) {
        const mx = (trail.current[i].x + trail.current[i + 1].x) / 2;
        const my = (trail.current[i].y + trail.current[i + 1].y) / 2;
        ctx.quadraticCurveTo(trail.current[i].x, trail.current[i].y, mx, my);
      }

      const grad = ctx.createLinearGradient(
        trail.current[0].x, trail.current[0].y,
        trail.current[trail.current.length - 1].x,
        trail.current[trail.current.length - 1].y
      );
      grad.addColorStop(0, `rgba(${LIME_R},${LIME_G},${LIME_B},0.45)`);
      grad.addColorStop(1, `rgba(${LIME_R},${LIME_G},${LIME_B},0)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalAlpha = 1;
      ctx.stroke();

      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}