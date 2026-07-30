import React, { useState } from 'react';
import { CalculationResult, DataPoint, DerivativeOrder, MethodType, SampleDataset } from '../types';
import { SAMPLE_DATASETS } from '../utils/sampleData';
import { validateInputs } from '../utils/validation';
import { calculateNumericalDifferentiation } from '../utils/mathEngine';
import {
  Calculator,
  Plus,
  Trash2,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  ArrowRight,
  Info,
} from 'lucide-react';

interface CalculatorSectionProps {
  onCalculationComplete: (result: CalculationResult) => void;
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  onCalculationComplete,
  showToast,
}) => {
  const defaultSample = SAMPLE_DATASETS[0];

  const [points, setPoints] = useState<DataPoint[]>(defaultSample.points);
  const [targetX, setTargetX] = useState<number | ''>(defaultSample.targetX);
  const [method, setMethod] = useState<MethodType>(defaultSample.recommendedMethod);
  const [order, setOrder] = useState<DerivativeOrder>(defaultSample.order);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(defaultSample.id);

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [validationWarnings, setValidationWarnings] = useState<string[]>([]);

  // Update point field
  const handlePointChange = (index: number, field: 'x' | 'y', value: string) => {
    const numVal = value === '' ? NaN : parseFloat(value);
    const newPoints = [...points];
    newPoints[index] = { ...newPoints[index], [field]: numVal };
    setPoints(newPoints);
  };

  // Add new data point row
  const handleAddPoint = () => {
    if (points.length >= 15) {
      showToast('warning', 'Limit Reached', 'Maximum 15 data points allowed for difference calculations.');
      return;
    }
    const lastX = points.length > 0 ? points[points.length - 1].x : 0;
    const secondLastX = points.length > 1 ? points[points.length - 2].x : 0;
    const h = points.length > 1 ? lastX - secondLastX : 1;

    setPoints([...points, { x: Number((lastX + h).toFixed(4)), y: 0 }]);
  };

  // Remove point row
  const handleRemovePoint = (index: number) => {
    const minRequired = order === 2 ? 3 : 2;
    if (points.length <= minRequired) {
      showToast('error', 'Cannot Remove', `At least ${minRequired} data points are required.`);
      return;
    }
    setPoints(points.filter((_, idx) => idx !== index));
  };

  // Load sample dataset
  const handlePresetSelect = (presetId: string) => {
    const preset = SAMPLE_DATASETS.find((s) => s.id === presetId);
    if (!preset) return;

    setSelectedPresetId(preset.id);
    setPoints(preset.points);
    setTargetX(preset.targetX);
    setMethod(preset.recommendedMethod);
    setOrder(preset.order);
    setValidationErrors([]);
    setValidationWarnings([]);

    showToast('info', 'Preset Loaded', `Loaded "${preset.name}". Click Calculate to evaluate.`);
  };

  // Reset form
  const handleReset = () => {
    setPoints([
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 4 },
      { x: 3, y: 9 },
    ]);
    setTargetX(1.5);
    setMethod('forward');
    setOrder(1);
    setSelectedPresetId('');
    setValidationErrors([]);
    setValidationWarnings([]);
    showToast('info', 'Form Reset', 'Calculator inputs restored to default values.');
  };

  // Calculate Derivative
  const handleCalculate = () => {
    const numericTargetX = typeof targetX === 'number' ? targetX : parseFloat(targetX as string);

    const validation = validateInputs(points, numericTargetX, method, order);

    setValidationErrors(validation.errors);
    setValidationWarnings(validation.warnings);

    if (!validation.isValid) {
      showToast('error', 'Validation Failed', validation.errors[0] || 'Please fix input errors.');
      return;
    }

    if (validation.warnings.length > 0) {
      showToast('warning', 'Calculation Warning', validation.warnings[0]);
    }

    const result = calculateNumericalDifferentiation(points, numericTargetX, method, order);
    onCalculationComplete(result);
    showToast(
      'success',
      'Calculation Complete',
      `f${order === 1 ? "'" : "''"}(${numericTargetX}) = ${result.derivativeValue.toFixed(6)} (${result.executionTimeMs}ms)`
    );
  };

  // Quick helper to fill equal spacing automatically
  const handleAutoEqualizeX = () => {
    if (points.length < 2) return;
    const startX = points[0].x || 0;
    const h = (points[1].x - startX) || 1;
    const newPoints = points.map((pt, i) => ({
      x: Number((startX + i * h).toFixed(4)),
      y: pt.y,
    }));
    setPoints(newPoints);
    showToast('info', 'Auto Equalized', `Generated equal spacing with step h = ${h}.`);
  };

  return (
    <section id="calculator-anchor" className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      {/* Title & Controls */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
              <Calculator className="w-4 h-4" />
              <span>Interactive Computation Workspace</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Numerical Differentiation Input
            </h2>
          </div>

          {/* Preset Selector */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Load Preset:</span>
            <select
              value={selectedPresetId}
              onChange={(e) => handlePresetSelect(e.target.value)}
              className="glass-input px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="" className="bg-slate-900 text-white">
                -- Select Sample Dataset --
              </option>
              {SAMPLE_DATASETS.map((sample) => (
                <option key={sample.id} value={sample.id} className="bg-slate-900 text-white">
                  {sample.category}: {sample.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Configuration Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Method Radio Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <span>Numerical Method</span>
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-950/50 p-1.5 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setMethod('forward')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === 'forward'
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Newton Forward
              </button>
              <button
                type="button"
                onClick={() => setMethod('backward')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === 'backward'
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Newton Backward
              </button>
            </div>
          </div>

          {/* Derivative Order Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Derivative Order</span>
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-950/50 p-1.5 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setOrder(1)}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  order === 1
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                1st Derivative f'(x)
              </button>
              <button
                type="button"
                onClick={() => setOrder(2)}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  order === 2
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                2nd Derivative f''(x)
              </button>
            </div>
          </div>

          {/* Target X Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-pink-400" />
              <span>Target Point (x)</span>
            </label>
            <input
              type="number"
              step="any"
              value={targetX}
              onChange={(e) => setTargetX(e.target.value === '' ? '' : parseFloat(e.target.value))}
              placeholder="e.g. 1.5"
              className="w-full glass-input px-4 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Point Inputs Table */}
        <div className="space-y-3 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Tabulated Data Points ({points.length})
              </h3>
              <span className="text-xs text-slate-400 font-mono">
                [h = {points.length > 1 ? (points[1].x - points[0].x).toFixed(4) : 'N/A'}]
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAutoEqualizeX}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold glass-panel text-indigo-300 hover:text-white hover:bg-indigo-600/30 border border-indigo-500/30 transition-all cursor-pointer"
              >
                Auto-Equalize Spacing h
              </button>
              <button
                type="button"
                onClick={handleAddPoint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Point</span>
              </button>
            </div>
          </div>

          {/* Data Points Grid */}
          <div className="overflow-x-auto">
            <div className="min-w-[450px] space-y-2">
              <div className="grid grid-cols-12 gap-3 px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-950/40 rounded-lg">
                <div className="col-span-1 text-center">#</div>
                <div className="col-span-5">X Value (Equidistant)</div>
                <div className="col-span-5">Y Value f(X)</div>
                <div className="col-span-1 text-center">Action</div>
              </div>

              {points.map((pt, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-3 items-center px-3 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/15 transition-all"
                >
                  <div className="col-span-1 text-center font-mono text-xs text-indigo-400 font-bold">
                    {idx}
                  </div>
                  <div className="col-span-5">
                    <input
                      type="number"
                      step="any"
                      value={isNaN(pt.x) ? '' : pt.x}
                      onChange={(e) => handlePointChange(idx, 'x', e.target.value)}
                      placeholder={`x${idx}`}
                      className="w-full glass-input px-3 py-1.5 rounded-lg text-xs font-mono font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="col-span-5">
                    <input
                      type="number"
                      step="any"
                      value={isNaN(pt.y) ? '' : pt.y}
                      onChange={(e) => handlePointChange(idx, 'y', e.target.value)}
                      placeholder={`y${idx}`}
                      className="w-full glass-input px-3 py-1.5 rounded-lg text-xs font-mono font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="col-span-1 text-center">
                    <button
                      type="button"
                      onClick={() => handleRemovePoint(idx)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
                      title="Delete point"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Validation Errors & Warnings Display */}
        {validationErrors.length > 0 && (
          <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-rose-400">
              <AlertTriangle className="w-4 h-4" />
              <span>Input Validation Errors</span>
            </div>
            <ul className="list-disc list-inside space-y-1 pl-1">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {validationWarnings.length > 0 && (
          <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-200 text-xs space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <span>Method Recommendation Warning</span>
            </div>
            <ul className="list-disc list-inside space-y-1 pl-1">
              {validationWarnings.map((warn, i) => (
                <li key={i}>{warn}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-5 py-3 rounded-xl glass-panel text-slate-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Form</span>
          </button>

          <button
            type="button"
            onClick={handleCalculate}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <Calculator className="w-5 h-5" />
            <span>Calculate Derivative Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
