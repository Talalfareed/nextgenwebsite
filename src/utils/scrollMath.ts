export interface PointerTilt {
  rotateX: number;
  rotateY: number;
}

export interface ScrollOrbit {
  spinY: number;
  tiltX: number;
  arcRotation: number;
  outerRingRotation: number;
  ringSpread: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function computePointerTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 6
): PointerTilt {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }

  const normalizedX = clamp((clientX - rect.left) / rect.width, 0, 1) * 2 - 1;
  const normalizedY = clamp((clientY - rect.top) / rect.height, 0, 1) * 2 - 1;

  const rawRotateX = Number((-normalizedY * maxDeg).toFixed(3));
  const rawRotateY = Number((normalizedX * maxDeg).toFixed(3));

  return {
    rotateX: rawRotateX === 0 ? 0 : rawRotateX,
    rotateY: rawRotateY === 0 ? 0 : rawRotateY,
  };
}

export function computeScrollOrbit(scrollY: number, viewportHeight: number): ScrollOrbit {
  const safeHeight = viewportHeight > 0 ? viewportHeight : 900;
  const progress = clamp(scrollY / (safeHeight * 1.4), 0, 2.5);
  const rawArc = -progress * 0.72;

  return {
    spinY: progress * Math.PI * 0.95,
    tiltX: Math.sin(progress * Math.PI * 0.6) * 0.18,
    arcRotation: rawArc === 0 ? 0 : rawArc,
    outerRingRotation: progress * 0.48,
    ringSpread: 1 + Math.sin(clamp(progress, 0, 1) * Math.PI) * 0.055,
  };
}
