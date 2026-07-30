import React, { useState } from 'react';
import { MethodType } from '../types';
import { Code, Copy, Check, Cpu, Zap, Layers } from 'lucide-react';

interface AlgorithmSectionProps {
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => void;
}

export const AlgorithmSection: React.FC<AlgorithmSectionProps> = ({ showToast }) => {
  const [activeMethod, setActiveMethod] = useState<MethodType>('forward');
  const [copied, setCopied] = useState(false);

  const forwardPseudocode = `ALGORITHM NewtonForwardDifferentiation(X[], Y[], n, target_x, order):
    // Step 1: Verify spacing h
    h = X[1] - X[0]
    IF h <= 0 THEN RETURN Error("Invalid step size")

    // Step 2: Compute parameter u
    u = (target_x - X[0]) / h

    // Step 3: Construct Forward Difference Matrix D[n][n]
    FOR i = 0 TO n - 1 DO
        D[i][0] = Y[i]
    END FOR

    FOR j = 1 TO n - 1 DO
        FOR i = 0 TO n - j - 1 DO
            D[i][j] = D[i + 1][j - 1] - D[i][j - 1]
        END FOR
    END FOR

    // Step 4: Differentiate Interpolation Polynomial P(u)
    dy1_sum = 0
    dy2_sum = 0

    FOR k = 1 TO n - 1 DO
        // Compute d/du [ u(u-1)(u-2)...(u-k+1) / k! ] at u
        coeff1 = DifferentiateBasis(u, k, order = 1)
        coeff2 = DifferentiateBasis(u, k, order = 2)

        dy1_sum = dy1_sum + (coeff1 * D[0][k])
        dy2_sum = dy2_sum + (coeff2 * D[0][k])
    END FOR

    // Step 5: Scale by step size h
    first_derivative = dy1_sum / h
    second_derivative = dy2_sum / (h * h)

    IF order == 1 THEN RETURN first_derivative
    ELSE RETURN second_derivative
END ALGORITHM`;

  const backwardPseudocode = `ALGORITHM NewtonBackwardDifferentiation(X[], Y[], n, target_x, order):
    // Step 1: Verify spacing h
    h = X[1] - X[0]
    IF h <= 0 THEN RETURN Error("Invalid step size")

    // Step 2: Compute parameter v
    v = (target_x - X[n - 1]) / h

    // Step 3: Construct Backward Difference Matrix D[n][n]
    FOR i = 0 TO n - 1 DO
        D[i][0] = Y[i]
    END FOR

    FOR j = 1 TO n - 1 DO
        FOR i = 0 TO n - j - 1 DO
            D[i][j] = D[i + 1][j - 1] - D[i][j - 1]
        END FOR
    END FOR

    // Step 4: Differentiate Backward Polynomial Q(v)
    dy1_sum = 0
    dy2_sum = 0

    FOR k = 1 TO n - 1 DO
        // Compute d/dv [ v(v+1)(v+2)...(v+k-1) / k! ] at v
        coeff1 = DifferentiateBackwardBasis(v, k, order = 1)
        coeff2 = DifferentiateBackwardBasis(v, k, order = 2)

        row = n - 1 - k   // Active backward diagonal entry
        dy1_sum = dy1_sum + (coeff1 * D[row][k])
        dy2_sum = dy2_sum + (coeff2 * D[row][k])
    END FOR

    // Step 5: Scale by step size h
    first_derivative = dy1_sum / h
    second_derivative = dy2_sum / (h * h)

    IF order == 1 THEN RETURN first_derivative
    ELSE RETURN second_derivative
END ALGORITHM`;

  const currentCode = activeMethod === 'forward' ? forwardPseudocode : backwardPseudocode;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    showToast('success', 'Code Copied', 'Pseudocode copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
              <Code className="w-4 h-4" />
              <span>Pseudocode & Algorithm Design</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Algorithm Specification
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-slate-950/60 p-1.5 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveMethod('forward')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeMethod === 'forward'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Forward Pseudocode
            </button>
            <button
              onClick={() => setActiveMethod('backward')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeMethod === 'backward'
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Backward Pseudocode
            </button>
          </div>
        </div>

        {/* Code Block Container */}
        <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-white/10 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-mono">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 font-bold text-slate-200">
                {activeMethod === 'forward' ? 'newton_forward_diff.pseudo' : 'newton_backward_diff.pseudo'}
              </span>
            </div>

            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <pre className="p-6 font-mono text-xs sm:text-sm text-indigo-200 overflow-x-auto leading-relaxed selection:bg-indigo-600 selection:text-white">
            {currentCode}
          </pre>
        </div>

        {/* Complexity Analysis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
              <Cpu className="w-4 h-4" />
              <span>Time Complexity: O(N²)</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Constructing the N × N difference matrix requires nested loops executing N(N-1)/2 subtractions.
              Derivative polynomial evaluation executes in O(N) operations.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
              <Layers className="w-4 h-4" />
              <span>Space Complexity: O(N²)</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Stores the full $N \times N$ upper-triangular difference matrix. Can be optimized to $O(N)$ auxiliary space in high-density memory environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
