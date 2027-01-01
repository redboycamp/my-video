import { getStaticFiles } from "remotion";

// Tabla de tiempos del video "Lágrima de Ruperto".
// Medida sobre las pausas del .mp3 de ElevenLabs ("crack" es aproximado: no hay pausa antes).
// Las escenas se ajustan solas a estos ms.
// La voz es el .mp3 de public/ generado con Multilingual v2; sin él, el video sale solo con SFX.
export const VOICE = getStaticFiles().find((x) => x.name.includes("multilingual_v2"))?.name ?? null;

export const MS = {
  bullet: 0, // This bullet just lost to glass.
  scratch: 2337, // Not even a scratch.
  hammer: 3774, // Hammer? Bounces.
  car: 5324, // A whole car? Nothing.
  pinch: 7459, // But pinch its tail...
  explode: 8809, // and it EXPLODES at 3,000 miles an hour.
  trap: 12067, // Here's the trap.
  molten: 13324, // Molten glass drips into ice water.
  skin: 15118, // The skin freezes first.
  core: 16674, // Then the core shrinks, and pulls.
  forces: 19387, // Outside squeezes in. Inside tears out.
  nick: 22309, // Nick the tail,
  crack: 23500, // and one crack eats everything.
  again: 25689, // Now watch that shot again.
  dies: 27118, // The bullet dies first.
  wave: 28873, // Then the shockwave reaches the tail.
  still: 31082, // So... still think
  end: 32836,
};

export const f = (ms: number) => Math.round(ms * 0.03);
export const TOTAL = f(MS.end);
export const S2 = f(MS.hammer);
export const S3 = f(MS.trap);
export const S4 = f(MS.again);
