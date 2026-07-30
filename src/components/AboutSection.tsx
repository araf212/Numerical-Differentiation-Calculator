import React from 'react';
import { Info, Keyboard, Award, BookOpen, GraduationCap, Sparkles, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      <div className="glass-card p-6 sm:p-10 rounded-2xl border border-white/10 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>University Academic Presentation Project</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Numerical Differentiation Presentation Suite
            </h2>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Grade A Numerical Methods Project</span>
          </div>
        </div>

        {/* Presentation Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>Key Presentation Capabilities</span>
            </h3>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-2.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Zero Hardcoded Inputs:</strong> Dynamically calculates order-N difference tables for any arbitrary $x, y$ data series.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Real-time Step Trace:</strong> Shows step-by-step substitution of step size $h$, distance parameter $u/v$, and term products.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Dual Order Support:</strong> Evaluates both 1st derivative $f'(x)$ (velocity) and 2nd derivative $f''(x)$ (acceleration).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Chart.js Curve Plot:</strong> Renders polynomial interpolation curves and derivative tangent lines.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Keyboard className="w-5 h-5 text-purple-400" />
              <span>Keyboard Shortcuts</span>
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center justify-between p-2 rounded-lg bg-black/40">
                <span>Calculate Derivative</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 text-indigo-300 font-mono font-bold">Ctrl + Enter</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-black/40">
                <span>Print / Save PDF Report</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 text-indigo-300 font-mono font-bold">Ctrl + P</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-black/40">
                <span>Toggle Dark / Light Theme</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 text-indigo-300 font-mono font-bold">Ctrl + Shift + D</kbd>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Architecture */}
        <div className="p-6 rounded-xl bg-slate-950/80 border border-white/10 space-y-3 text-xs text-slate-300">
          <h4 className="font-bold text-white text-sm">Technology & Deployment Specification</h4>
          <p className="leading-relaxed">
            Built using React 19, TypeScript, Tailwind CSS, Chart.js, and KaTeX math rendering. Optimized for serverless zero-backend browser execution, client-side persistence, and deployment readiness on Vercel, Netlify, or GitHub Pages.
          </p>
        </div>
      </div>
    </section>
  );
};
