export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.35,
  base: 0.55,
  slow: 0.75,
  draw: 1.2,
} as const;

export const MOTION_STAGGER = {
  tight: 0.06,
  base: 0.08,
  relaxed: 0.12,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  margin: "-80px" as const,
} as const;

export const MOTION_SPRING = {
  snappy: {
    type: "spring" as const,
    stiffness: 380,
    damping: 32,
  },
  gentle: {
    type: "spring" as const,
    stiffness: 260,
    damping: 26,
  },
} as const;
