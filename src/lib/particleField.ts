/**
 * Campo de partículas del fondo: física y dibujo puros, sin React.
 * Los nodos "respiran" alrededor de su posición base y se apartan del puntero;
 * cerca del puntero se iluminan en verde/cian y se conectan formando una malla.
 */

export interface ParticleNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isCyan: boolean;
}

export interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

interface ActiveNode {
  node: ParticleNode;
  proximity: number;
}

const INTERACTION_RADIUS = 175;
const CONNECT_DISTANCE = 88;
const FLOAT_AMPLITUDE = 2.4;
const SPRING = 0.08;
const DAMPING = 0.82;
const PUSH_FORCE = 2.6;

const IDLE_COLOR = 'rgba(15, 23, 42, 0.13)';
const GREEN = '50, 160, 72';
const CYAN = '2, 132, 199';

const nodeColor = (node: ParticleNode, alpha: number) => `rgba(${node.isCyan ? CYAN : GREEN}, ${alpha})`;

export const createNodes = (width: number, height: number): ParticleNode[] => {
  const spacing = width < 768 ? 64 : 54;
  const cols = Math.ceil(width / spacing) + 1;
  const rows = Math.ceil(height / spacing) + 1;
  const nodes: ParticleNode[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Offset determinístico para un aspecto orgánico sin aleatoriedad entre renders
      const baseX = c * spacing + (((r * 37 + c * 17) % 15) - 7);
      const baseY = r * spacing + (((r * 23 + c * 41) % 15) - 7);
      nodes.push({
        baseX,
        baseY,
        x: baseX,
        y: baseY,
        vx: 0,
        vy: 0,
        radius: (r + c) % 4 === 0 ? 2.1 : 1.45,
        phase: r * 0.4 + c * 0.6,
        isCyan: (r + c) % 3 === 0,
      });
    }
  }

  return nodes;
};

/** Avanza la física un paso y devuelve los nodos afectados por el puntero. */
const stepNodes = (nodes: ParticleNode[], pointer: PointerState, time: number, animate: boolean): ActiveNode[] => {
  const active: ActiveNode[] = [];

  for (const node of nodes) {
    const targetX = node.baseX + (animate ? Math.sin(time * 0.9 + node.phase) * FLOAT_AMPLITUDE : 0);
    const targetY = node.baseY + (animate ? Math.cos(time * 0.8 + node.phase) * FLOAT_AMPLITUDE : 0);

    if (pointer.active) {
      const dx = node.x - pointer.x;
      const dy = node.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < INTERACTION_RADIUS && dist > 0.001) {
        const proximity = 1 - dist / INTERACTION_RADIUS;
        node.vx += (dx / dist) * proximity * PUSH_FORCE;
        node.vy += (dy / dist) * proximity * PUSH_FORCE;
        if (proximity > 0.05) active.push({ node, proximity });
      }
    }

    node.vx = (node.vx + (targetX - node.x) * SPRING) * DAMPING;
    node.vy = (node.vy + (targetY - node.y) * SPRING) * DAMPING;
    node.x += node.vx;
    node.y += node.vy;
  }

  return active;
};

const drawSpotlight = (ctx: CanvasRenderingContext2D, pointer: PointerState, width: number, height: number) => {
  const gradient = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, INTERACTION_RADIUS * 1.25);
  gradient.addColorStop(0, 'rgba(50, 160, 72, 0.08)');
  gradient.addColorStop(0.55, 'rgba(2, 132, 199, 0.045)');
  gradient.addColorStop(1, 'rgba(2, 132, 199, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
};

/** Todos los nodos en reposo se dibujan en un único path: un solo fill por frame. */
const drawIdleNodes = (ctx: CanvasRenderingContext2D, nodes: ParticleNode[]) => {
  ctx.beginPath();
  for (const node of nodes) {
    ctx.moveTo(node.x + node.radius, node.y);
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
  }
  ctx.fillStyle = IDLE_COLOR;
  ctx.fill();
};

const drawActiveMesh = (ctx: CanvasRenderingContext2D, active: ActiveNode[], pointer: PointerState) => {
  ctx.lineWidth = 1;

  active.forEach((a, i) => {
    const distToPointer = Math.hypot(a.node.x - pointer.x, a.node.y - pointer.y);
    const pointerReach = INTERACTION_RADIUS * 0.68;
    if (distToPointer < pointerReach) {
      ctx.beginPath();
      ctx.moveTo(a.node.x, a.node.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.strokeStyle = nodeColor(a.node, (1 - distToPointer / pointerReach) * 0.28);
      ctx.stroke();
    }

    for (let j = i + 1; j < active.length; j++) {
      const b = active[j];
      const dist = Math.hypot(a.node.x - b.node.x, a.node.y - b.node.y);
      if (dist >= CONNECT_DISTANCE) continue;
      ctx.beginPath();
      ctx.moveTo(a.node.x, a.node.y);
      ctx.lineTo(b.node.x, b.node.y);
      ctx.strokeStyle = nodeColor(a.node, (1 - dist / CONNECT_DISTANCE) * Math.min(a.proximity, b.proximity) * 0.55);
      ctx.stroke();
    }

    // Nodo iluminado encima del gris de base
    ctx.beginPath();
    ctx.arc(a.node.x, a.node.y, a.node.radius + a.proximity * 1.75, 0, Math.PI * 2);
    ctx.fillStyle = nodeColor(a.node, 0.35 + a.proximity * 0.6);
    ctx.fill();
  });
};

export interface FrameParams {
  ctx: CanvasRenderingContext2D;
  nodes: ParticleNode[];
  pointer: PointerState;
  width: number;
  height: number;
  time: number;
  /** false con prefers-reduced-motion: sin respiración autónoma. */
  animate: boolean;
}

export const renderFrame = ({ ctx, nodes, pointer, width, height, time, animate }: FrameParams) => {
  ctx.clearRect(0, 0, width, height);
  if (pointer.active) drawSpotlight(ctx, pointer, width, height);
  const active = stepNodes(nodes, pointer, time, animate);
  drawIdleNodes(ctx, nodes);
  if (pointer.active) drawActiveMesh(ctx, active, pointer);
};

/** Indica si todavía hay nodos en movimiento (para poder detener el loop). */
export const isSettled = (nodes: ParticleNode[]) =>
  nodes.every((node) => Math.abs(node.vx) < 0.01 && Math.abs(node.vy) < 0.01);
