// src/utils/math.ts

// 1. Scale Logic
export const calculateScale = (totalAcres: number, canvasWidth: number) => {
  const SQFT_PER_ACRE = 43560;
  const sideInFeet = Math.sqrt(totalAcres * SQFT_PER_ACRE);
  return canvasWidth / sideInFeet;
};

// 2. Size Logic
export const getElementSize = (val: number, unit: 'cent' | 'acre', pxPerFt: number) => {
  const sqFt = unit === 'acre' ? val * 43560 : val * 435.6;
  const sideFt = Math.sqrt(sqFt);
  return sideFt * pxPerFt;
};

// 3. Collision Logic
export const checkCollision = (target: any, others: any[], buffer = 10) => {
  return others.some((other) => {
    if (other.id === target.id) return false;
    return (
      target.x < other.x + other.width + buffer &&
      target.x + target.width + buffer > other.x &&
      target.y < other.y + other.height + buffer &&
      target.y + target.height + buffer > other.y
    );
  });
};