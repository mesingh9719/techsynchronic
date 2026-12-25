// Dot-matrix drawings the particle field assembles into. Each dot is [column, row, accent].
export type ShapeName = 'bloom' | 'website' | 'dashboard' | 'phone' | 'design';
export type Dot = readonly [number, number, 0 | 1];
export type DotShape = { cols: number; rows: number; dots: Dot[] };

function draw(cols: number, rows: number, paint: (pen: ReturnType<typeof createPen>) => void): DotShape {
  const cells = new Map<string, Dot>();
  paint(createPen(cells));
  return { cols, rows, dots: [...cells.values()] };
}

function createPen(cells: Map<string, Dot>) {
  const dot = (x: number, y: number, accent: 0 | 1 = 0) => { cells.set(`${x},${y}`, [x, y, accent]); };
  const fill = (x: number, y: number, w: number, h: number, accent: 0 | 1 = 0) => {
    for (let row = y; row < y + h; row++) for (let col = x; col < x + w; col++) dot(col, row, accent);
  };
  const box = (x: number, y: number, w: number, h: number, accent: 0 | 1 = 0) => {
    // Corners are left out so frames read as rounded.
    fill(x + 1, y, w - 2, 1, accent);
    fill(x + 1, y + h - 1, w - 2, 1, accent);
    fill(x, y + 1, 1, h - 2, accent);
    fill(x + w - 1, y + 1, 1, h - 2, accent);
  };
  return { dot, fill, box };
}

const website = draw(52, 38, ({ dot, fill, box }) => {
  box(0, 0, 52, 38);
  fill(1, 4, 50, 1);
  dot(2, 2, 1); dot(4, 2); dot(6, 2);
  fill(4, 7, 6, 2);
  fill(33, 7, 4, 1); fill(39, 7, 4, 1); fill(45, 7, 4, 1);
  fill(4, 13, 20, 2); fill(4, 16, 14, 2);
  fill(4, 20, 18, 1);
  fill(4, 23, 10, 3, 1);
  box(29, 11, 20, 16);
  for (let i = 0; i < 9; i++) { dot(31 + i, 24 - i); dot(39 + i, 16 + i); }
  fill(43, 13, 3, 3, 1);
  box(4, 30, 13, 6); box(19, 30, 14, 6); box(35, 30, 14, 6);
});

const dashboard = draw(52, 38, ({ fill, box }) => {
  box(0, 0, 52, 38);
  fill(11, 1, 1, 36);
  fill(3, 3, 5, 2);
  [8, 12, 16, 20, 24].forEach((row, index) => fill(3, row, 6, 1, index === 1 ? 1 : 0));
  box(14, 3, 11, 6); box(27, 3, 11, 6); box(40, 3, 10, 6);
  fill(16, 5, 4, 2); fill(29, 5, 6, 2); fill(42, 5, 3, 2);
  [4, 6, 5, 9, 8, 11, 13].forEach((height, index) => fill(15 + index * 5, 25 - height, 3, height, index > 4 ? 1 : 0));
  fill(14, 25, 36, 1);
  [28, 31, 34].forEach((row, index) => { fill(14, row, 9, 1); fill(27, row, 12, 1); fill(45, row, 5, 1, index === 0 ? 1 : 0); });
});

const phone = draw(24, 44, ({ dot, fill, box }) => {
  box(0, 0, 24, 44);
  fill(9, 2, 6, 1);
  fill(3, 6, 10, 2); fill(18, 6, 3, 2, 1);
  box(3, 11, 18, 11);
  [[5, 19], [6, 18], [7, 17], [8, 17], [9, 17], [10, 16], [11, 15], [12, 14], [13, 14], [14, 14], [15, 13]].forEach(([x, y]) => dot(x, y));
  fill(16, 13, 3, 3, 1);
  [25, 29, 33].forEach(row => { fill(3, row, 2, 2); fill(7, row, 14, 1); fill(7, row + 1, 8, 1); });
  fill(3, 38, 18, 3, 1);
});

const design = draw(52, 38, ({ dot, fill, box }) => {
  box(0, 0, 30, 38);
  fill(4, 4, 12, 2); fill(4, 8, 18, 1);
  box(4, 12, 22, 11);
  fill(4, 26, 8, 3); box(14, 26, 12, 9);
  box(35, 0, 17, 30);
  fill(38, 4, 7, 2); box(38, 8, 11, 8); fill(38, 19, 11, 1); fill(38, 22, 11, 3);
  // A pen curve joining the desktop and phone artboards.
  for (let i = 0; i <= 34; i++) {
    const t = i / 34;
    dot(Math.round(8 + 38 * t), Math.round(17 + Math.sin(t * Math.PI * 2) * 6 + t * 14), 1);
  }
  fill(7, 16, 3, 3, 1); fill(45, 30, 3, 3, 1);
});

export const shapes: Record<Exclude<ShapeName, 'bloom'>, DotShape> = { website, dashboard, phone, design };

export const serviceShapes: Record<string, ShapeName> = {
  'custom-software': 'dashboard',
  'web-development': 'website',
  'ui-ux-design': 'design',
  'mobile-apps': 'phone',
};
