// Cámara estenopeica: x = derecha, y = altura, z = profundidad (metros).
export const F = 1000; // distancia focal
export const CX = 540;
export const HY = 1160; // horizonte en pantalla
export const EYE = 2.7; // altura de la cámara
export const NEAR = 0.8;

export type P3 = [number, number, number];

export const project = ([x, y, z]: P3, cam: number): [number, number] => {
  const d = Math.max(z - cam, NEAR);
  return [CX + (F * x) / d, HY - (F * (y - EYE)) / d];
};

// Recorta el polígono contra el plano cercano antes de proyectarlo.
export const poly = (pts: P3[], cam: number): string => {
  const min = cam + NEAR;
  const out: P3[] = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length];
    if (a[2] >= min) out.push(a);
    if (a[2] >= min !== b[2] >= min) {
      const t = (min - a[2]) / (b[2] - a[2]);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, min]);
    }
  });
  if (out.length < 3) return "";
  return "M" + out.map((p) => project(p, cam).map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";
};

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
