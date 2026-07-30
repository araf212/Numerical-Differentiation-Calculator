export type MethodType = 'forward' | 'backward';
export type DerivativeOrder = 1 | 2;

export interface DataPoint {
  x: number;
  y: number;
}

export interface CellHighlight {
  row: number;
  col: number;
  value: number;
  label: string;
}

export interface StepItem {
  stepNumber: number;
  title: string;
  latex: string;
  explanation: string;
  subSteps?: string[];
  highlightCells?: { row: number; col: number }[];
}

export interface CalculationResult {
  method: MethodType;
  order: DerivativeOrder;
  points: DataPoint[];
  targetX: number;
  h: number;
  baseX: number; // x0 for forward, xn for backward
  baseIndex: number;
  u: number;
  differenceTable: number[][]; // table[row][col]
  tableHeaders: string[];
  activeCells: CellHighlight[];
  derivativeValue: number;
  firstDerivativeValue: number;
  secondDerivativeValue: number;
  executionTimeMs: number;
  steps: StepItem[];
  formulaLatex: string;
  polynomialPoints: { x: number; y: number }[];
  tangentPoints: { x: number; y: number }[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  h?: number;
}

export interface SampleDataset {
  id: string;
  name: string;
  category: string;
  description: string;
  points: DataPoint[];
  targetX: number;
  recommendedMethod: MethodType;
  order: DerivativeOrder;
  expectedDyDx?: number;
}

export type NavTab = 'home' | 'theory' | 'calculator' | 'algorithms' | 'flowchart' | 'simulation' | 'about';
