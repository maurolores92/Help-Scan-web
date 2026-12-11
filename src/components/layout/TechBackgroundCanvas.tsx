import React, { useEffect, useRef } from 'react';
import { createNodes, isSettled, PointerState, renderFrame } from '../../lib/particleField';

const MAX_DPR = 2;
const IDLE_FRAME_MS = 1000 / 30; // sin puntero activo alcanza con 30 fps
const POINTER_SMOOTHING = 0.16;

/**
 * Fondo de nodos que reacciona al puntero, fijo detrás de toda la página.
 * Optimizaciones: pausa con la pestaña oculta, 30 fps en reposo, un solo fill
 * para los nodos en reposo y, con reduced-motion, sin respiración autónoma
 * (el loop se detiene en cuanto todo queda quieto).
 */
export const TechBackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    let width = 0;
    let height = 0;
    let nodes = createNodes(0, 0);
    let frameId = 0;
    let lastFrame = 0;
    const target = { x: 0, y: 0 };
    const pointer: PointerState = { x: 0, y: 0, active: false };

    const draw = (timestamp: number) => {
      renderFrame({ ctx, nodes, pointer, width, height, time: timestamp / 1000, animate: !reducedMotion });
    };

    const loop = (timestamp: number) => {
      frameId = 0;
      if (document.hidden) return;

      if (pointer.active) {
        pointer.x += (target.x - pointer.x) * POINTER_SMOOTHING;
        pointer.y += (target.y - pointer.y) * POINTER_SMOOTHING;
      }

      if (pointer.active || timestamp - lastFrame >= IDLE_FRAME_MS) {
        lastFrame = timestamp;
        draw(timestamp);
      }

      const keepRunning = !reducedMotion || pointer.active || !isSettled(nodes);
      if (keepRunning) frameId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!frameId && !document.hidden) frameId = requestAnimationFrame(loop);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      draw(performance.now());
      start();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!pointer.active) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      }
      start();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      start();
    };

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };

    resize();
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', start);
    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', start);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="tech-background" aria-hidden="true" />;
};
