import React from 'react';
import { GitBranch, Play, CheckCircle2, ArrowDown, HelpCircle, Layers, Check } from 'lucide-react';

export const FlowchartSection: React.FC = () => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
      <div className="glass-card p-6 sm:p-10 rounded-2xl border border-white/10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 pb-6 border-b border-white/10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold text-indigo-300 border border-indigo-500/30">
            <GitBranch className="w-4 h-4 text-indigo-400" />
            <span>Process Flow Diagram</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Algorithmic Decision Flowchart
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-300">
            Visual execution path for Newton Forward and Backward Difference numerical differentiation.
          </p>
        </div>

        {/* Visual Flowchart Nodes */}
        <div className="flex flex-col items-center space-y-4 max-w-md mx-auto">
          {/* Node 1: Start */}
          <div className="w-48 py-3 px-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs text-center shadow-lg flex items-center justify-center gap-2">
            <Play className="w-4 h-4 fill-slate-950" />
            <span>START PROCESS</span>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400 animate-bounce" />

          {/* Node 2: Input Data */}
          <div className="w-full p-4 rounded-xl glass-panel border border-indigo-500/30 text-center space-y-1">
            <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Input Stage</div>
            <div className="text-sm font-bold text-white">Enter Tabulated Points (X[], Y[]) & Target X</div>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400" />

          {/* Node 3: Validation Decision */}
          <div className="w-full p-5 rounded-xl bg-amber-500/10 border-2 border-amber-500/40 text-center space-y-2 transform rotate-0 shadow-lg">
            <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-amber-300 uppercase">
              <HelpCircle className="w-4 h-4" />
              <span>Validation Check</span>
            </div>
            <div className="text-xs font-semibold text-white">
              Are X values equidistant? <br />
              <span className="font-mono text-amber-300">(h = x<sub>i+1</sub> - x<sub>i</sub> = Constant?)</span>
            </div>
          </div>

          {/* Decision Split */}
          <div className="w-full grid grid-cols-2 gap-4 text-xs font-bold text-center">
            <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200">
              NO ❌ <br />
              <span className="text-[11px] font-normal">Throw Error: Spacing non-uniform</span>
            </div>
            <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-200">
              YES ✅ <br />
              <span className="text-[11px] font-normal">Compute Step Size h = x₁ - x₀</span>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400" />

          {/* Node 4: Method Selection Split */}
          <div className="w-full p-4 rounded-xl glass-panel border border-purple-500/30 text-center space-y-2">
            <div className="text-xs font-bold text-purple-300 uppercase tracking-wider">Method Selection</div>
            <div className="grid grid-cols-2 gap-3 text-xs text-left">
              <div className="p-3 rounded-lg bg-indigo-950/80 border border-indigo-500/40 space-y-1">
                <span className="font-bold text-indigo-300">Forward Method</span>
                <p className="text-[11px] text-slate-300">Base: x₀</p>
                <p className="text-[11px] font-mono text-indigo-200">u = (x - x₀)/h</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-950/80 border border-purple-500/40 space-y-1">
                <span className="font-bold text-purple-300">Backward Method</span>
                <p className="text-[11px] text-slate-300">Base: xₙ</p>
                <p className="text-[11px] font-mono text-purple-200">v = (x - xₙ)/h</p>
              </div>
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400" />

          {/* Node 5: Difference Matrix */}
          <div className="w-full p-4 rounded-xl glass-panel border border-white/10 text-center space-y-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Matrix Construction</div>
            <div className="text-sm font-bold text-white">Construct Difference Matrix Δ^k y or ∇^k y</div>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400" />

          {/* Node 6: Polynomial Derivative */}
          <div className="w-full p-4 rounded-xl bg-indigo-950/80 border border-indigo-500/40 text-center space-y-1">
            <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Formula Substitution</div>
            <div className="text-sm font-bold text-white">
              Substitute u/v & Differences into f'(x) or f''(x) Formula
            </div>
          </div>

          <ArrowDown className="w-5 h-5 text-indigo-400" />

          {/* Node 7: End / Output */}
          <div className="w-48 py-3 px-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-extrabold text-xs text-center shadow-lg flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>OUTPUT DERIVATIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
};
