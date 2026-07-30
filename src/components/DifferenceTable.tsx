import React from 'react';
import { CalculationResult } from '../types';
import { Table, Sparkles, HelpCircle } from 'lucide-react';

interface DifferenceTableProps {
  result: CalculationResult;
}

export const DifferenceTable: React.FC<DifferenceTableProps> = ({ result }) => {
  const { method, points, differenceTable, activeCells } = result;
  const isForward = method === 'forward';

  // Check if cell (row, col) is an active cell used in Newton calculation
  const isActiveCell = (row: number, col: number) => {
    return activeCells.some((c) => c.row === row && c.col === col);
  };

  const getActiveLabel = (row: number, col: number) => {
    const found = activeCells.find((c) => c.row === row && c.col === col);
    return found ? found.label : null;
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
            <Table className="w-4 h-4" />
            <span>Matrix Computation Result</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Newton {isForward ? 'Forward' : 'Backward'} Difference Table
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Highlighted Cells = Used in Formula</span>
          </span>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono text-center border-collapse">
          <thead>
            <tr className="bg-slate-950/70 text-indigo-300 border-b border-white/10">
              <th className="py-3 px-4 font-bold border-r border-white/10">i</th>
              <th className="py-3 px-4 font-bold border-r border-white/10">x_i</th>
              <th className="py-3 px-4 font-bold border-r border-white/10">y_i</th>
              {Array.from({ length: points.length - 1 }).map((_, k) => (
                <th key={k} className="py-3 px-4 font-bold border-r border-white/10 whitespace-nowrap">
                  {isForward ? `Δ^${k + 1} y` : `∇^${k + 1} y`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-200">
            {points.map((pt, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-white/5 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-400 border-r border-white/10 bg-slate-950/30">
                  {rowIdx}
                </td>
                <td className="py-3 px-4 text-indigo-300 font-semibold border-r border-white/10">
                  {pt.x}
                </td>
                {/* y_i cell (col 1 in activeCells indexing) */}
                <td
                  className={`py-3 px-4 border-r border-white/10 font-semibold transition-all relative ${
                    isActiveCell(rowIdx, 1)
                      ? 'bg-gradient-to-r from-indigo-600/40 to-purple-600/40 text-white font-extrabold shadow-inner border-2 border-indigo-400/80'
                      : ''
                  }`}
                >
                  {pt.y.toFixed(4)}
                  {isActiveCell(rowIdx, 1) && (
                    <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-indigo-500 text-white font-mono">
                      {getActiveLabel(rowIdx, 1)}
                    </span>
                  )}
                </td>

                {/* Differences columns */}
                {Array.from({ length: points.length - 1 }).map((_, colIdx) => {
                  const colNumber = colIdx + 1; // col 1 is Δ1y, col 2 is Δ2y
                  const val = differenceTable[rowIdx][colNumber];
                  const hasValue = val !== undefined && !isNaN(val) && rowIdx < points.length - colNumber;
                  const active = isActiveCell(rowIdx, colNumber + 1);
                  const activeLabel = getActiveLabel(rowIdx, colNumber + 1);

                  return (
                    <td
                      key={colIdx}
                      className={`py-3 px-4 border-r border-white/10 font-semibold transition-all relative whitespace-nowrap ${
                        !hasValue
                          ? 'bg-slate-950/20 text-slate-600'
                          : active
                          ? 'bg-gradient-to-r from-indigo-600/50 to-pink-600/50 text-amber-200 font-extrabold shadow-lg border-2 border-amber-400'
                          : ''
                      }`}
                    >
                      {hasValue ? val.toFixed(4) : '-'}
                      {active && hasValue && (
                        <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-extrabold font-mono shadow">
                          {activeLabel}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Explanatory Footer */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start gap-3">
        <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">How to read this table: </span>
          Each difference column is computed as the difference between adjacent lower-order entries:{' '}
          <span className="font-mono text-indigo-300">
            {isForward ? 'Δ^k y_i = Δ^(k-1) y_(i+1) - Δ^(k-1) y_i' : '∇^k y_i = ∇^(k-1) y_i - ∇^(k-1) y_(i-1)'}
          </span>
          . Highlighted golden/purple badges mark the active entries passed to the Newton derivative polynomial.
        </div>
      </div>
    </div>
  );
};
