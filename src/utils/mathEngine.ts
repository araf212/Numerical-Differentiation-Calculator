import {
  CalculationResult,
  CellHighlight,
  DataPoint,
  DerivativeOrder,
  MethodType,
  StepItem,
} from '../types';

/**
 * Multiplies a polynomial array [c0, c1, c2, ...] by (var - alpha)
 */
function multiplyPolyFactor(poly: number[], alpha: number): number[] {
  const result = new Array(poly.length + 1).fill(0);
  for (let i = 0; i < poly.length; i++) {
    result[i + 1] += poly[i]; // x * c_i
    result[i] += poly[i] * alpha; // alpha * c_i
  }
  return result;
}

/**
 * Evaluates polynomial [c0, c1, c2, ...] at x
 */
function evalPoly(poly: number[], val: number): number {
  let sum = 0;
  let p = 1;
  for (let i = 0; i < poly.length; i++) {
    sum += poly[i] * p;
    p *= val;
  }
  return sum;
}

/**
 * Computes 1st derivative coefficients of polynomial
 */
function polyFirstDerivative(poly: number[]): number[] {
  if (poly.length <= 1) return [0];
  const deriv = new Array(poly.length - 1);
  for (let i = 1; i < poly.length; i++) {
    deriv[i - 1] = poly[i] * i;
  }
  return deriv;
}

/**
 * Computes 2nd derivative coefficients of polynomial
 */
function polySecondDerivative(poly: number[]): number[] {
  return polyFirstDerivative(polyFirstDerivative(poly));
}

/**
 * Factorial helper
 */
function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

/**
 * Constructs the Newton Difference Table matrix.
 * table[row][col]
 * col 0: y values
 * col k: k-th forward or backward differences
 */
export function buildDifferenceTable(points: DataPoint[]): number[][] {
  const n = points.length;
  const table: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    table[i][0] = points[i].y;
  }

  for (let j = 1; j < n; j++) {
    for (let i = 0; i < n - j; i++) {
      table[i][j] = table[i + 1][j - 1] - table[i][j - 1];
    }
  }

  return table;
}

/**
 * Computes Newton Forward/Backward Numerical Differentiation
 */
export function calculateNumericalDifferentiation(
  points: DataPoint[],
  targetX: number,
  method: MethodType,
  order: DerivativeOrder = 1
): CalculationResult {
  const startTime = performance.now();
  const n = points.length;
  const h = points[1].x - points[0].x;

  const diffTable = buildDifferenceTable(points);

  const isForward = method === 'forward';
  const baseIndex = isForward ? 0 : n - 1;
  const baseX = points[baseIndex].x;
  const u = (targetX - baseX) / h;

  const activeCells: CellHighlight[] = [];
  const tableHeaders: string[] = ['x_i', 'y_i'];

  for (let k = 1; k < n; k++) {
    const symbol = isForward ? `\\Delta^${k}y` : `\\nabla^${k}y`;
    tableHeaders.push(symbol);
  }

  // Active cells extraction
  if (isForward) {
    for (let k = 0; k < n; k++) {
      activeCells.push({
        row: 0,
        col: k + 1, // shift for x column
        value: diffTable[0][k],
        label: k === 0 ? 'y_0' : `\\Delta^${k} y_0`,
      });
    }
  } else {
    for (let k = 0; k < n; k++) {
      const row = n - 1 - k;
      activeCells.push({
        row,
        col: k + 1,
        value: diffTable[row][k],
        label: k === 0 ? `y_${n - 1}` : `\\nabla^${k} y_${n - 1}`,
      });
    }
  }

  // Evaluate First and Second derivatives
  let dy1_sum = 0;
  let dy2_sum = 0;

  const termBreakdown1: { k: number; coeffVal: number; diffVal: number; product: number }[] = [];
  const termBreakdown2: { k: number; coeffVal: number; diffVal: number; product: number }[] = [];

  for (let k = 1; k < n; k++) {
    // Build polynomial basis P_k(u) or Q_k(v)
    let poly = [1];
    for (let j = 0; j < k; j++) {
      const alpha = isForward ? -j : j;
      poly = multiplyPolyFactor(poly, alpha);
    }
    // Divide poly by k!
    const fact = factorial(k);
    const polyScaled = poly.map((c) => c / fact);

    const d1Poly = polyFirstDerivative(polyScaled);
    const d2Poly = polySecondDerivative(polyScaled);

    const coeff1 = evalPoly(d1Poly, u);
    const coeff2 = evalPoly(d2Poly, u);

    const diffVal = isForward ? diffTable[0][k] : diffTable[n - 1 - k][k];

    const prod1 = coeff1 * diffVal;
    const prod2 = coeff2 * diffVal;

    dy1_sum += prod1;
    dy2_sum += prod2;

    termBreakdown1.push({ k, coeffVal: coeff1, diffVal, product: prod1 });
    termBreakdown2.push({ k, coeffVal: coeff2, diffVal, product: prod2 });
  }

  const firstDerivativeValue = dy1_sum / h;
  const secondDerivativeValue = dy2_sum / (h * h);

  const derivativeValue = order === 1 ? firstDerivativeValue : secondDerivativeValue;

  // Generate polynomial curve points
  const minX = points[0].x - 0.2 * h;
  const maxX = points[n - 1].x + 0.2 * h;
  const stepX = (maxX - minX) / 120;
  const polynomialPoints: { x: number; y: number }[] = [];

  for (let x = minX; x <= maxX + 1e-9; x += stepX) {
    const localU = (x - baseX) / h;
    let yVal = diffTable[baseIndex][0];
    let term = 1;

    for (let k = 1; k < n; k++) {
      term *= isForward ? (localU - (k - 1)) / k : (localU + (k - 1)) / k;
      const diffVal = isForward ? diffTable[0][k] : diffTable[n - 1 - k][k];
      yVal += term * diffVal;
    }
    polynomialPoints.push({ x: Number(x.toFixed(4)), y: Number(yVal.toFixed(4)) });
  }

  // Calculate target Y on polynomial curve
  let targetY = diffTable[baseIndex][0];
  let targetTerm = 1;
  for (let k = 1; k < n; k++) {
    targetTerm *= isForward ? (u - (k - 1)) / k : (u + (k - 1)) / k;
    const diffVal = isForward ? diffTable[0][k] : diffTable[n - 1 - k][k];
    targetY += targetTerm * diffVal;
  }

  // Tangent line points
  const tangentRange = 1.2 * h;
  const tangentPoints: { x: number; y: number }[] = [
    {
      x: Number((targetX - tangentRange).toFixed(4)),
      y: Number((targetY - firstDerivativeValue * tangentRange).toFixed(4)),
    },
    {
      x: Number(targetX.toFixed(4)),
      y: Number(targetY.toFixed(4)),
    },
    {
      x: Number((targetX + tangentRange).toFixed(4)),
      y: Number((targetY + firstDerivativeValue * tangentRange).toFixed(4)),
    },
  ];

  // Construct Step-by-Step Trace
  const steps: StepItem[] = [];

  // Step 1: Compute h
  steps.push({
    stepNumber: 1,
    title: 'Calculate Equal Interval Step Size (h)',
    latex: `h = x_1 - x_0 = ${points[1].x} - ${points[0].x} = ${h.toFixed(6)}`,
    explanation:
      'The step size h is the constant distance between consecutive x data points. Newton difference formulas require equidistant spacing.',
  });

  // Step 2: Compute u / v
  const varSymbol = isForward ? 'u' : 'v';
  const baseSymbol = isForward ? 'x_0' : `x_${n - 1}`;
  steps.push({
    stepNumber: 2,
    title: `Calculate Dimensionless Distance Parameter (${varSymbol})`,
    latex: `${varSymbol} = \\frac{x - ${baseSymbol}}{h} = \\frac{${targetX} - ${baseX}}{${h}} = ${u.toFixed(6)}`,
    explanation: `Parameter ${varSymbol} measures the offset of target point x = ${targetX} from base reference point ${baseSymbol} = ${baseX} in units of step size h.`,
  });

  // Step 3: Difference Table Construction
  const activeLabelsStr = activeCells.map((c) => `${c.label} = ${c.value.toFixed(4)}`).join(', ');
  steps.push({
    stepNumber: 3,
    title: `Construct Newton ${isForward ? 'Forward' : 'Backward'} Difference Table`,
    latex: `\\text{Selected Differences: } ${activeLabelsStr}`,
    explanation: `Calculated the difference matrix. The primary values along the ${
      isForward ? 'top diagonal (forward differences from y₀)' : 'bottom diagonal (backward differences from yₙ)'
    } will be substituted into the formula.`,
  });

  // Step 4: Formula Substitution
  let formulaLatex = '';
  if (isForward) {
    if (order === 1) {
      formulaLatex = `f'(x) = \\frac{1}{h} \\left[ \\Delta y_0 + \\frac{2u-1}{2}\\Delta^2 y_0 + \\frac{3u^2-6u+2}{6}\\Delta^3 y_0 + \\frac{2u^3-9u^2+11u-3}{12}\\Delta^4 y_0 + \\dots \\right]`;
    } else {
      formulaLatex = `f''(x) = \\frac{1}{h^2} \\left[ \\Delta^2 y_0 + (u-1)\\Delta^3 y_0 + \\frac{6u^2-18u+11}{12}\\Delta^4 y_0 + \\dots \\right]`;
    }
  } else {
    if (order === 1) {
      formulaLatex = `f'(x) = \\frac{1}{h} \\left[ \\nabla y_n + \\frac{2v+1}{2}\\nabla^2 y_n + \\frac{3v^2+6v+2}{6}\\nabla^3 y_n + \\frac{2v^3+9v^2+11v+3}{12}\\nabla^4 y_n + \\dots \\right]`;
    } else {
      formulaLatex = `f''(x) = \\frac{1}{h^2} \\left[ \\nabla^2 y_n + (v+1)\\nabla^3 y_n + \\frac{6v^2+18v+11}{12}\\nabla^4 y_n + \\dots \\right]`;
    }
  }

  const activeBreakdown = order === 1 ? termBreakdown1 : termBreakdown2;
  const subStepLines = activeBreakdown.map(
    (t) =>
      `Term k=${t.k}: coeff = ${t.coeffVal.toFixed(6)}, diff = ${t.diffVal.toFixed(4)} \\implies \\text{product} = ${t.product.toFixed(6)}`
  );

  steps.push({
    stepNumber: 4,
    title: `Substitute Values into Newton ${isForward ? 'Forward' : 'Backward'} ${order === 1 ? '1st' : '2nd'} Derivative Formula`,
    latex: formulaLatex,
    explanation: `Substituting ${varSymbol} = ${u.toFixed(6)} and step size h = ${h} into the differentiated polynomial expression:`,
    subSteps: subStepLines,
  });

  // Step 5: Final Result
  const finalHFactor = order === 1 ? `\\frac{1}{${h.toFixed(6)}}` : `\\frac{1}{${(h * h).toFixed(6)}}`;
  const sumVal = order === 1 ? dy1_sum : dy2_sum;
  steps.push({
    stepNumber: 5,
    title: 'Evaluate Final Numerical Derivative',
    latex: `f^{${order === 1 ? "'" : "''"}})(${targetX}) = ${finalHFactor} \\times (${sumVal.toFixed(6)}) = ${derivativeValue.toFixed(6)}`,
    explanation: `The calculated ${order === 1 ? '1st derivative (slope)' : '2nd derivative (curvature)'} at x = ${targetX} is ${derivativeValue.toFixed(6)}.`,
  });

  const executionTimeMs = performance.now() - startTime;

  return {
    method,
    order,
    points,
    targetX,
    h,
    baseX,
    baseIndex,
    u,
    differenceTable: diffTable,
    tableHeaders,
    activeCells,
    derivativeValue,
    firstDerivativeValue,
    secondDerivativeValue,
    executionTimeMs: Number(executionTimeMs.toFixed(3)),
    steps,
    formulaLatex,
    polynomialPoints,
    tangentPoints,
  };
}
