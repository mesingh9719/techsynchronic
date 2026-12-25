import { useEffect, useRef } from 'react';
import { useAnimations } from './animationContext';
import { shapes } from './shapes';
import type { ShapeName } from './shapes';

// One fixed canvas behind every page. Elements with data-shape are anchors: as they scroll through
// the viewport the dots assemble into that drawing, morph into the next one, and drift between them.
type Anchor = { shape: ShapeName; pinned: boolean; x: number; y: number; w: number; h: number };
type Pose = { x: number; y: number; size: number; accent: number };

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const ALPHA_STEPS = 8;
const COLORS = { dark: ['#e9e8ff', '#ffb31f'], light: ['#3a31c4', '#e58a00'] } as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function startField(canvas: HTMLCanvasElement, reducedMotion: boolean) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  let width = 0;
  let height = 0;
  let anchors: Anchor[] = [];
  let darkBands: [number, number][] = [];
  let frame = 0;
  let lastTime = 0;
  let lastScroll = window.scrollY;
  let energy = 0;
  let arrived = false;
  const pointer = { x: -9999, y: -9999 };

  const count = window.innerWidth < 700 ? 700 : 1150;
  const columns = Math.ceil(Math.sqrt(count * 1.6));
  const rows = Math.ceil(count / columns);
  const particles = Array.from({ length: count }, (_, index) => ({
    x: 0,
    y: 0,
    size: 1.5,
    looseX: Math.random(),
    looseY: Math.random(),
    gridX: ((index % columns) + 0.5) / columns,
    gridY: (Math.floor(index / columns) + 0.5) / rows,
    speed: 5 + Math.random() * 6,
    offset: Math.random(),
    angle: Math.random() * Math.PI * 2,
  }));

  function measure() {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    const scroll = window.scrollY;
    anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-shape]'), element => {
      const box = element.getBoundingClientRect();
      return { shape: element.dataset.shape as ShapeName, pinned: element.dataset.pin !== undefined, x: box.left + box.width / 2, y: box.top + scroll + box.height / 2, w: box.width, h: box.height };
    }).filter(anchor => anchor.w > 0).sort((a, b) => a.y - b.y);
    darkBands = Array.from(document.querySelectorAll<HTMLElement>('[data-tone="dark"]'), element => {
      const box = element.getBoundingClientRect();
      return [box.top + scroll, box.bottom + scroll];
    });
    if (reducedMotion) render(0);
  }

  function pose(anchor: Anchor, index: number, time: number): Pose {
    if (anchor.shape === 'bloom') {
      // Seeds of a marigold: every dot turns by the golden angle, and one pulse runs through them all.
      const radius = Math.min(anchor.w, anchor.h) / 2;
      const ring = Math.sqrt((index + 0.5) / count);
      const pulse = Math.sin(ring * 11 - time * 1.5);
      const angle = index * GOLDEN_ANGLE + time * 0.04;
      const reach = radius * ring * (1 + pulse * 0.025);
      return {
        x: Math.cos(angle) * reach,
        y: Math.sin(angle) * reach,
        size: (radius / Math.sqrt(count)) * (0.5 + ring * 0.2 + pulse * 0.17),
        accent: ring > 0.42 ? 1 : 0,
      };
    }
    const shape = shapes[anchor.shape];
    const pitch = Math.min(anchor.w / shape.cols, anchor.h / shape.rows);
    const [column, row, accent] = shape.dots[index % shape.dots.length];
    return {
      x: (column - (shape.cols - 1) / 2) * pitch,
      y: (row - (shape.rows - 1) / 2) * pitch,
      size: pitch * (0.31 + Math.sin(time * 1.5 - (column + row) * 0.16) * 0.05),
      accent,
    };
  }

  function render(delta: number) {
    const time = reducedMotion ? 0 : lastTime / 1000;
    const scroll = window.scrollY;
    const travelled = scroll - lastScroll;
    lastScroll = scroll;
    energy = mix(energy, clamp(Math.abs(travelled) / 26), reducedMotion ? 0 : 0.09);

    const narrow = width <= 860;
    const view = scroll + height / 2;
    let next = anchors.findIndex(anchor => anchor.y > view);
    if (next === -1) next = anchors.length;
    let from: Anchor | undefined = anchors[next - 1];
    let to: Anchor | undefined = anchors[next];
    let progress = 0;
    let ambient = 1;
    if (from && to && to.y - from.y < height * 1.75) {
      progress = (view - from.y) / (to.y - from.y);
      ambient = 0;
    } else {
      const fromGap = from ? (view - from.y) / height : Infinity;
      const toGap = to ? (to.y - view) / height : Infinity;
      if (toGap < fromGap) from = to;
      to = undefined;
      ambient = smooth(0.5, 0.95, Math.min(fromGap, toGap));
    }
    if (reducedMotion) { progress = Math.round(progress); ambient = Math.round(ambient); }
    if (!from) ambient = 1;

    const buckets: number[][] = Array.from({ length: 4 * ALPHA_STEPS }, () => []);
    const field = height * 1.16;
    const parallax = reducedMotion ? 0 : scroll;
    // Dots that stream between drawings can cross text, so they fade more than pinned ones.
    const streaming = narrow || !(from?.pinned && to?.pinned);

    for (let index = 0; index < count; index++) {
      const particle = particles[index];
      let x = 0;
      let y = 0;
      let size = 1.6;
      let accent = index % 5 === 0 ? 1 : 0;
      let scatter = 0;

      if (from && ambient < 1) {
        const start = pose(from, index, time);
        x = start.x; y = start.y; size = start.size; accent = start.accent;
        let centerX = from.x;
        let centerY = from.y;
        if (to) {
          const end = pose(to, index, time);
          const lead = particle.offset * 0.16 + (narrow ? 0.18 : 0);
          const morph = reducedMotion ? progress : smooth(0.24 + lead, 0.6 + lead, progress);
          x = mix(x, end.x, morph); y = mix(y, end.y, morph); size = mix(size, end.size, morph);
          if (morph > 0.5) accent = end.accent;
          scatter = Math.sin(morph * Math.PI);
          // Linear travel holds a pinned drawing beside the text as it scrolls past. Elsewhere, and in
          // one column where that would cover the text, dots stay put and then stream to the next one.
          const travel = streaming ? morph : progress;
          centerX = mix(from.x, to.x, travel);
          centerY = mix(from.y, to.y, travel);
        }
        const drift = scatter * Math.min(width, 900) * 0.16 * (0.3 + particle.offset);
        x += centerX + Math.cos(particle.angle) * drift;
        y += centerY - scroll + Math.sin(particle.angle) * drift;
      }

      let alpha = 1 - scatter * (streaming ? 0.75 : 0.35);
      if (ambient > 0) {
        // In step at rest; scrolling stirs the dots, then they settle back into one grid.
        const looseX = mix(particle.gridX, particle.looseX, energy * 0.35) * width;
        const wave = Math.sin(particle.gridX * 9 + time * 0.7 + parallax * 0.004) * (12 + energy * 40);
        let looseY = mix(particle.gridY, particle.looseY, energy * 0.35) * field - parallax * 0.18 + wave;
        looseY = ((looseY % field) + field) % field - height * 0.08;
        if (ambient === 1 && !reducedMotion) {
          if (looseY - particle.y > field / 2) particle.y += field;
          else if (particle.y - looseY > field / 2) particle.y -= field;
        }
        x = mix(x, looseX, ambient);
        y = mix(y, looseY, ambient);
        size = mix(size, 1.7, ambient);
        alpha = mix(alpha, index % 3 === 0 ? 0.34 : 0, ambient);
        // Part-way between a drawing and the grid, dots pass over text, most of all in one column.
        alpha *= 1 - Math.sin(ambient * Math.PI) * (narrow ? 0.85 : 0.4);
      }

      if (!arrived) {
        // Start loosely around the first drawing, so arriving dots never cross the headline.
        const spread = 40 + particle.offset * 150;
        particle.x = x + Math.cos(particle.angle) * spread;
        particle.y = y + Math.sin(particle.angle) * spread;
      }
      if (reducedMotion) {
        particle.x = x; particle.y = y; particle.size = size;
      } else {
        const reachX = particle.x - pointer.x;
        const reachY = particle.y - pointer.y;
        const distance = Math.hypot(reachX, reachY);
        if (distance < 110 && distance > 0.1) {
          const push = (1 - distance / 110) * 46;
          x += (reachX / distance) * push;
          y += (reachY / distance) * push;
        }
        const follow = 1 - Math.exp(-particle.speed * delta);
        particle.x = mix(particle.x, x, follow);
        particle.y = mix(particle.y, y, follow);
        particle.size = mix(particle.size, size, follow);
      }

      if (alpha < 0.03 || particle.y < -10 || particle.y > height + 10) continue;
      const documentY = particle.y + scroll;
      const dark = darkBands.some(([top, bottom]) => documentY >= top && documentY < bottom);
      if (!dark && ambient > 0) alpha *= mix(1, 0.7, ambient);
      const step = Math.min(ALPHA_STEPS - 1, Math.floor(alpha * ALPHA_STEPS));
      buckets[((dark ? 0 : 2) + accent) * ALPHA_STEPS + step].push(particle.x, particle.y, Math.max(0.5, particle.size));
    }

    arrived = true;
    context!.clearRect(0, 0, width, height);
    buckets.forEach((dots, key) => {
      if (!dots.length) return;
      const group = Math.floor(key / ALPHA_STEPS);
      context!.globalAlpha = ((key % ALPHA_STEPS) + 1) / ALPHA_STEPS;
      context!.fillStyle = COLORS[group < 2 ? 'dark' : 'light'][group % 2];
      context!.beginPath();
      for (let i = 0; i < dots.length; i += 3) {
        context!.moveTo(dots[i] + dots[i + 2], dots[i + 1]);
        context!.arc(dots[i], dots[i + 1], dots[i + 2], 0, Math.PI * 2);
      }
      context!.fill();
    });
  }

  function tick(now: number) {
    const delta = Math.min(0.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    render(delta);
    frame = requestAnimationFrame(tick);
  }
  const redraw = () => render(0);
  const movePointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = event.clientX; pointer.y = event.clientY;
  };
  const clearPointer = () => { pointer.x = -9999; pointer.y = -9999; };

  measure();
  // Fonts, images and opened FAQs all move the anchors, so follow the page height.
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  window.addEventListener('resize', measure);
  if (reducedMotion) {
    window.addEventListener('scroll', redraw, { passive: true });
  } else {
    window.addEventListener('pointermove', movePointer, { passive: true });
    document.addEventListener('pointerleave', clearPointer);
    // requestAnimationFrame already pauses in background tabs.
    frame = requestAnimationFrame(tick);
  }
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('resize', measure);
    window.removeEventListener('scroll', redraw);
    window.removeEventListener('pointermove', movePointer);
    document.removeEventListener('pointerleave', clearPointer);
  };
}

export function SyncField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useAnimations();
  useEffect(() => (canvas.current ? startField(canvas.current, reducedMotion) : undefined), [reducedMotion]);
  return <canvas className="sync-field" ref={canvas} aria-hidden="true" />;
}
