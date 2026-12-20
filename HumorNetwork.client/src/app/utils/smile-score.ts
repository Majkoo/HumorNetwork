import { MAX_SMILE } from '../services/ml/ml-config';

export function isValidSmile(value: number | null): value is number {
  return value !== null && Number.isFinite(value) && value >= 0 && value <= MAX_SMILE;
}

export function calculateSmileScore(left: number | null, right: number | null): number | null {
  if (left === null || right === null || !Number.isFinite(left) || !Number.isFinite(right)) {
    return null;
  }

  const score = ((left + right) / 2) * 5;
  return Math.round(Math.max(0, Math.min(5, score)) * 100) / 100;
}
