import React from 'react';
import { MathView } from './MathView';
import {
  BookOpen,
  CheckCircle,
  XCircle,
  Lightbulb,
  Cpu,
  TrendingUp,
  Layers,
  Sparkles,
} from 'lucide-react';

export const TheorySection: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-semibold text-indigo-300 border border-indigo-500/30">
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <span>Core Concepts & Mathematics</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Theory of Numerical Differentiation
        </h2>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300">
          Understanding finite difference approximations when explicit mathematical function forms are unknown or discrete.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">What is Numerical Differentiation?</h3>
          </div>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Numerical differentiation is a class of algorithms used to estimate the derivative (rate of change) of a function $f(x)$ at a given point, using a set of discrete data values $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            In experimental physics and engineering, functions are often known only at discrete sampled time steps or locations. Finite difference interpolation polynomials replace the unknown continuous curve $f(x)$ with a polynomial $P(x)$, which can then be differentiated analytically.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Analytical vs. Numerical</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead>
                <tr className="border-b border-white/10 text-indigo-300">
                  <th className="py-2 pr-3">Feature</th>
                  <th className="py-2 px-3">Analytical</th>
                  <th className="py-2 pl-3">Numerical</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="py-2.5 font-semibold text-white pr-3">Requirement</td>
                  <td className="py-2.5 px-3">Exact $f(x)$ equation</td>
                  <td className="py-2.5 pl-3">Tabulated data points</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-white pr-3">Precision</td>
                  <td className="py-2.5 px-3 text-emerald-400 font-semibold">100% Exact</td>
                  <td className="py-2.5 pl-3 text-amber-300 font-semibold">Approximation</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-white pr-3">Complexity</td>
                  <td className="py-2.5 px-3">Hard for implicit functions</td>
                  <td className="py-2.5 pl-3">Algorithmic & linear</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Formula Showcase Section */}
      <div className="glass-card p-6 sm:p-10 rounded-2xl border border-white/10 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-extrabold text-white">Mathematical Formulas & Derivations</h3>
          <p className="text-sm text-slate-300">Newton Forward & Backward difference derivative formulas</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Newton Forward Formula */}
          <div className="p-6 rounded-xl bg-slate-900/80 border border-indigo-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-indigo-300">1. Newton Forward Difference Method</h4>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-indigo-500/20 text-indigo-300">
                Best near x₀
              </span>
            </div>

            <div className="text-xs text-slate-300 space-y-2">
              <p>Let <MathView math="u = \frac{x - x_0}{h}" /> where <MathView math="h = x_{i+1} - x_i" />.</p>
              <p className="font-semibold text-white">First Derivative <MathView math="f'(x)" />:</p>
              <div className="p-3 rounded-lg bg-black/40 border border-indigo-500/20 overflow-x-auto text-indigo-200">
                <MathView
                  block
                  math="f'(x) = \frac{1}{h} \left[ \Delta y_0 + \frac{2u-1}{2}\Delta^2 y_0 + \frac{3u^2-6u+2}{6}\Delta^3 y_0 + \frac{2u^3-9u^2+11u-3}{12}\Delta^4 y_0 + \dots \right]"
                />
              </div>

              <p className="font-semibold text-white pt-2">Special Case at $x = x_0$ ($u = 0$):</p>
              <div className="p-3 rounded-lg bg-black/40 border border-indigo-500/20 overflow-x-auto text-indigo-200">
                <MathView
                  block
                  math="f'(x_0) = \frac{1}{h} \left[ \Delta y_0 - \frac{1}{2}\Delta^2 y_0 + \frac{1}{3}\Delta^3 y_0 - \frac{1}{4}\Delta^4 y_0 + \dots \right]"
                />
              </div>

              <p className="font-semibold text-white pt-2">Second Derivative $f''(x)$:</p>
              <div className="p-3 rounded-lg bg-black/40 border border-indigo-500/20 overflow-x-auto text-indigo-200">
                <MathView
                  block
                  math="f''(x) = \frac{1}{h^2} \left[ \Delta^2 y_0 + (u-1)\Delta^3 y_0 + \frac{6u^2-18u+11}{12}\Delta^4 y_0 + \dots \right]"
                />
              </div>
            </div>
          </div>

          {/* Newton Backward Formula */}
          <div className="p-6 rounded-xl bg-slate-900/80 border border-purple-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-purple-300">2. Newton Backward Difference Method</h4>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-purple-500/20 text-purple-300">
                Best near xₙ
              </span>
            </div>

            <div className="text-xs text-slate-300 space-y-2">
              <p>Let <MathView math="v = \frac{x - x_n}{h}" /> where <MathView math="h = x_{i+1} - x_i" />.</p>
              <p className="font-semibold text-white">First Derivative <MathView math="f'(x)" />:</p>
              <div className="p-3 rounded-lg bg-black/40 border border-purple-500/20 overflow-x-auto text-purple-200">
                <MathView
                  block
                  math="f'(x) = \frac{1}{h} \left[ \nabla y_n + \frac{2v+1}{2}\nabla^2 y_n + \frac{3v^2+6v+2}{6}\nabla^3 y_n + \frac{2v^3+9v^2+11v+3}{12}\nabla^4 y_n + \dots \right]"
                />
              </div>

              <p className="font-semibold text-white pt-2">Special Case at $x = x_n$ ($v = 0$):</p>
              <div className="p-3 rounded-lg bg-black/40 border border-purple-500/20 overflow-x-auto text-purple-200">
                <MathView
                  block
                  math="f'(x_n) = \frac{1}{h} \left[ \nabla y_n + \frac{1}{2}\nabla^2 y_n + \frac{1}{3}\nabla^3 y_n + \frac{1}{4}\nabla^4 y_n + \dots \right]"
                />
              </div>

              <p className="font-semibold text-white pt-2">Second Derivative $f''(x)$:</p>
              <div className="p-3 rounded-lg bg-black/40 border border-purple-500/20 overflow-x-auto text-purple-200">
                <MathView
                  block
                  math="f''(x) = \frac{1}{h^2} \left[ \nabla^2 y_n + (v+1)\nabla^3 y_n + \frac{6v^2+18v+11}{12}\nabla^4 y_n + \dots \right]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Variable Guide */}
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Variable Notation Key</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="font-mono text-indigo-400 font-bold">x₀, xₙ</span>: First and last x values
            </div>
            <div>
              <span className="font-mono text-indigo-400 font-bold">h</span>: Equal interval step size (<MathView math="x_{i+1} - x_i" />)
            </div>
            <div>
              <span className="font-mono text-indigo-400 font-bold">u, v</span>: Normalized distance parameter
            </div>
            <div>
              <span className="font-mono text-indigo-400 font-bold">Δ, ∇</span>: Forward and Backward difference operators
            </div>
          </div>
        </div>
      </div>

      {/* Pros, Cons, Applications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-emerald-500/20 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <CheckCircle className="w-5 h-5" />
            <h3>Advantages</h3>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li>No analytical function equation required.</li>
            <li>Handles experimental tabulated sensor data.</li>
            <li>Polynomial derivative degree easily controlled.</li>
            <li>High accuracy when points are closely spaced.</li>
          </ul>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-rose-500/20 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold">
            <XCircle className="w-5 h-5" />
            <h3>Disadvantages</h3>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li>Sensitive to noise or measurement errors in Y values.</li>
            <li>Requires strictly equal step size $h$.</li>
            <li>Higher order differences can amplify roundoff error.</li>
            <li>Loss of accuracy outside interpolation range.</li>
          </ul>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-sky-500/20 space-y-3">
          <div className="flex items-center gap-2 text-sky-400 font-bold">
            <TrendingUp className="w-5 h-5" />
            <h3>Applications</h3>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li>Velocity & Acceleration from position telemetry.</li>
            <li>Heat transfer & thermal gradient calculations.</li>
            <li>Edge detection in digital image processing.</li>
            <li>Financial option sensitivity (Greeks) modeling.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
