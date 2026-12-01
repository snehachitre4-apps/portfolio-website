// Turns a pointer position into a parallax offset from -1 to 1 on each axis,
// measured from the centre of the room. Pure function, so it is unit tested.

export interface Offset {
  x: number;
  y: number;
}

const clamp = (v: number) => Math.min(1, Math.max(-1, v));

export function pointerOffset(x: number, y: number, width: number, height: number): Offset {
  if (!(width > 0) || !(height > 0)) return { x: 0, y: 0 };
  return {
    x: clamp((x / width) * 2 - 1),
    y: clamp((y / height) * 2 - 1),
  };
}
