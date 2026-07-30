import React, { useState } from 'react';
import { CalculationResult } from '../types';
import { MathView } from './MathView';
import {
  PlayCircle,
  CheckCircle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Zap,
} from 'lucide-react';

interface StepSimulationProps {
  result: CalculationResult;
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => void;
}

export const StepSimulation: React.FC<StepSimulationProps> = ({ result, showToast }) => {
  const [expandedSteps, setExpandedSteps] = useState<number[]>([1, 2, 3, 4, 5]);
  const [copied, setCopied] = useState(false);

  const toggleStep = (stepNumber: number) => {
    if (expandedSteps.includes(stepNumber)) {
      setExpandedSteps(expandedSteps.filter((s) => s !== stepNumber));
    } else {
      setExpandedSteps([...expandedSteps, stepNumber]);
    }
  };

  const toggleAll = () => {
    if (expandedSteps.length === result.steps.length) {
      setExpandedSteps([]);
    } else {
      setExpandedSteps(result.steps.map((s) => s.stepNumber));
    }
  };

  const handleCopyText = () => {
    let traceText = `STEP-BY-STEP NUMERICAL DIFFERENTIATION TRACE\n`;
    traceText += `Target X = ${result.targetX} | Method = Newton ${result.method.toUpperCase()}\n\n`;

    result.steps.forEach((st) => {
      traceText += `Step ${st.stepNumber}: ${st.title}\n`;
      traceText += `${st.explanation}\n`;
      traceText += `Formula: ${st.latex}\n`;
      if (st.subSteps) {
        st.subSteps.forEach((sub) => {
          traceText += `  - ${sub}\n`;
        });
      }
      traceText += `\n`;
    });

    navigator.clipboard.writeText(traceText);
    setCopied(true);
    showToast('success', 'Copied to Clipboard', 'Full step-by-step trace copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-8">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 mb-1">
            <PlayCircle className="w-4 h-4 animate-pulse" />
            <span>Interactive Algorithmic Trace</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Step-by-Step Simulation
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-white/10 text-xs text-slate-300 font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>{result.executionTimeMs} ms</span>
          </div>

          <button
            onClick={toggleAll}
            className="px-3 py-1.5 rounded-xl glass-panel text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            {expandedSteps.length === result.steps.length ? 'Collapse All' : 'Expand All'}
          </button>

          <button
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-bold transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Steps'}</span>
          </button>
        </div>
      </div>

      {/* Steps Timeline Stack */}
      <div className="space-y-4">
        {result.steps.map((step) => {
          const isExpanded = expandedSteps.includes(step.stepNumber);

          return (
            <div
              key={step.stepNumber}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? 'bg-slate-900/80 border-indigo-500/40 shadow-xl'
                  : 'bg-white/5 border-white/5 hover:border-white/20'
              }`}
            >
              {/* Step Title Header */}
              <button
                onClick={() => toggleStep(step.stepNumber)}
                className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-extrabold shadow-md ${
                      step.stepNumber === 5
                        ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950'
                        : 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white'
                    }`}
                  >
                    {step.stepNumber}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{step.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-1">{step.explanation}</p>
                  </div>
                </div>

                <div className="p-1 rounded-lg text-slate-400 hover:text-white">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Step Expanded Content */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-white/10 space-y-4 animate-fade-in">
                  {/* Explanation text */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.explanation}
                  </p>

                  {/* Mathematical LaTeX Formula */}
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-indigo-500/30 overflow-x-auto text-indigo-200">
                    <MathView block math={step.latex} />
                  </div>

                  {/* Sub-steps / term breakdown if available */}
                  {step.subSteps && step.subSteps.length > 0 && (
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span>Term-by-Term Substitution Breakdown</span>
                      </h5>
                      <div className="space-y-1 font-mono text-xs text-slate-300 overflow-x-auto">
                        {step.subSteps.map((sub, i) => (
                          <div key={i} className="py-1 border-b border-white/5 last:border-none">
                            <MathView math={sub} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
