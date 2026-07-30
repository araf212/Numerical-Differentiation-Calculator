import React from 'react';
import { NavTab, SampleDataset } from '../types';
import { SAMPLE_DATASETS } from '../utils/sampleData';
import {
  Calculator,
  BookOpen,
  Sparkles,
  ArrowRight,
  Zap,
  LineChart,
  CheckCircle2,
  Table2,
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (tab: NavTab) => void;
  onLoadSample: (sample: SampleDataset) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onLoadSample }) => {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-purple-600/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs font-semibold text-indigo-300 border border-indigo-500/30 mb-8 shadow-lg shadow-indigo-950/50">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
          <span>Academic Numerical Methods Engine</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Numerical Differentiation <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            Newton Forward & Backward
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 dark:text-slate-300 light:text-slate-600 font-normal leading-relaxed mb-10">
          An interactive, zero-hardcode computational laboratory designed for university numerical analysis presentations.
          Construct difference tables, step-by-step simulations, and derivative curves in real time.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={() => onNavigate('calculator')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:scale-[1.02] transition-all duration-300 flex items-center gap-3 cursor-pointer"
          >
            <Calculator className="w-5 h-5" />
            <span>Launch Interactive Calculator</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('theory')}
            className="px-7 py-4 rounded-xl glass-panel text-slate-200 hover:text-white font-bold text-sm sm:text-base border border-white/10 hover:border-white/25 hover:bg-white/10 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <span>Explore Mathematical Theory</span>
          </button>
        </div>

        {/* Preset Quick Load Bar */}
        <div className="max-w-4xl mx-auto glass-card rounded-2xl p-6 border border-white/10 text-left">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Quick Test Presets (Click to Load)</span>
            </div>
            <span className="text-xs text-slate-400">Pre-validated Datasets</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SAMPLE_DATASETS.slice(0, 3).map((sample) => (
              <button
                key={sample.id}
                onClick={() => {
                  onLoadSample(sample);
                  onNavigate('calculator');
                }}
                className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/40 text-left transition-all duration-200 group cursor-pointer"
              >
                <div className="text-xs font-semibold text-indigo-300 group-hover:text-indigo-200 flex items-center justify-between">
                  <span>{sample.category}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 uppercase font-mono">
                    {sample.recommendedMethod}
                  </span>
                </div>
                <div className="text-sm font-bold text-white group-hover:text-indigo-100 mt-1 line-clamp-1">
                  {sample.name}
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                  <span>Target x = {sample.targetX}</span>
                  <span>•</span>
                  <span>{sample.points.length} points</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
          <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
              <Table2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Dynamic Difference Tables</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Generates order-N forward and backward difference tables with active matrix diagonal cell highlighting.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Step-by-Step Simulation</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Deconstructs the calculation into step-by-step traces with parameter $u$, factorials, and term substitution.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-pink-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mb-4">
              <LineChart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Interactive Curve & Tangent Plot</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Renders Chart.js plots of interpolation polynomial curves and the calculated derivative tangent line.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
