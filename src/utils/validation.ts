import { DataPoint, MethodType, ValidationResult } from '../types';

/**
 * Validates user input points, step size, spacing, and target X value.
 */
export function validateInputs(
  points: DataPoint[],
  targetX: number | null,
  method: MethodType,
  order: number = 1
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 1. Point count validation
  const minRequired = order === 2 ? 3 : 2;
  if (!points || points.length < minRequired) {
    errors.push(`At least ${minRequired} data points are required for ${order === 2 ? '2nd derivative' : '1st derivative'} calculations.`);
    return { isValid: false, errors, warnings };
  }

  // 2. Numeric and NaN checks
  for (let i = 0; i < points.length; i++) {
    const pt = points[i];
    if (typeof pt.x !== 'number' || isNaN(pt.x) || !isFinite(pt.x)) {
      errors.push(`X value at point ${i + 1} is invalid or empty.`);
    }
    if (typeof pt.y !== 'number' || isNaN(pt.y) || !isFinite(pt.y)) {
      errors.push(`Y value at point ${i + 1} is invalid or empty.`);
    }
  }

  if (targetX === null || typeof targetX !== 'number' || isNaN(targetX) || !isFinite(targetX)) {
    errors.push('Target X value is invalid or missing.');
  }

  if (errors.length > 0) {
    return { isValid: false, errors, warnings };
  }

  // 3. Duplicate X values & strict ordering check
  for (let i = 0; i < points.length - 1; i++) {
    if (Math.abs(points[i + 1].x - points[i].x) < 1e-10) {
      errors.push(`Duplicate or identical X values detected at indices ${i + 1} and ${i + 2} (x = ${points[i].x}).`);
    } else if (points[i + 1].x < points[i].x) {
      errors.push(`X values must be in ascending order. Value at point ${i + 2} (${points[i + 1].x}) is less than point ${i + 1} (${points[i].x}).`);
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors, warnings };
  }

  // 4. Equal spacing check (h)
  const initialH = points[1].x - points[0].x;
  if (initialH <= 0) {
    errors.push('Step size h must be strictly positive (x[i+1] > x[i]).');
    return { isValid: false, errors, warnings };
  }

  const tolerance = 1e-5;
  for (let i = 1; i < points.length - 1; i++) {
    const diff = points[i + 1].x - points[i].x;
    if (Math.abs(diff - initialH) > tolerance) {
      errors.push(
        `Non-uniform interval spacing detected! Step between x${i} and x${i + 1} is ${diff.toFixed(
          5
        )}, but expected h = ${initialH.toFixed(5)}. Newton methods require equal spacing h.`
      );
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors, warnings };
  }

  // 5. Target X warnings & tips
  if (targetX !== null) {
    const x0 = points[0].x;
    const xn = points[points.length - 1].x;
    const mid = (x0 + xn) / 2;

    if (targetX < x0 || targetX > xn) {
      warnings.push(
        `Target X = ${targetX} lies outside the range [${x0}, ${xn}]. Numerical differentiation via finite differences performs extrapolation outside bounds and may lose accuracy.`
      );
    }

    if (method === 'forward' && targetX > mid) {
      warnings.push(
        `Target X = ${targetX} is closer to the end of the interval (x_n = ${xn}). Newton Backward Difference Method is generally recommended for points near the end of the data.`
      );
    } else if (method === 'backward' && targetX < mid) {
      warnings.push(
        `Target X = ${targetX} is closer to the beginning of the interval (x_0 = ${x0}). Newton Forward Difference Method is generally recommended for points near the start of the data.`
      );
    }
  }

  return {
    isValid: true,
    errors,
    warnings,
    h: initialH,
  };
}
