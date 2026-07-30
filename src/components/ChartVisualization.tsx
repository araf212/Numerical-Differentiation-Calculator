import React from 'react';
import { CalculationResult } from '../types';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title,
  ChartData,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { LineChart, Sparkles, Info } from 'lucide-react';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend, Title);

interface ChartProps {
  result: CalculationResult;
}

export const ChartVisualization: React.FC<ChartProps> = ({ result }) => {
  const { points, targetX, polynomialPoints, tangentPoints, derivativeValue, order, method } = result;

  // Chart dataset preparation
  const chartData: ChartData<'line'> = {
    datasets: [
      // 1. Fitted Newton Interpolation Polynomial Curve
      {
        label: 'Newton Interpolation Curve P(x)',
        data: polynomialPoints.map((p) => ({ x: p.x, y: p.y })),
        borderColor: '#818cf8', // indigo-400
        backgroundColor: 'rgba(129, 140, 248, 0.1)',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.3,
        showLine: true,
      },
      // 2. Original Tabulated Data Points
      {
        label: 'Tabulated Data Points (x_i, y_i)',
        data: points.map((p) => ({ x: p.x, y: p.y })),
        borderColor: '#38bdf8', // sky-400
        backgroundColor: '#0284c7',
        borderWidth: 0,
        pointRadius: 6,
        pointHoverRadius: 9,
        showLine: false,
      },
      // 3. Tangent Line at Target X
      {
        label: `Tangent Line Slope f'(${targetX}) = ${result.firstDerivativeValue.toFixed(4)}`,
        data: tangentPoints.map((p) => ({ x: p.x, y: p.y })),
        borderColor: '#f43f5e', // rose-500
        borderWidth: 2,
        borderDash: [6, 4],
        pointRadius: 0,
        showLine: true,
      },
      // 4. Highlighted Target Point
      {
        label: `Target Point x = ${targetX}`,
        data: [{ x: tangentPoints[1].x, y: tangentPoints[1].y }],
        borderColor: '#fbbf24', // amber-400
        backgroundColor: '#f59e0b',
        pointRadius: 9,
        pointHoverRadius: 12,
        pointStyle: 'star',
        showLine: false,
      },
    ],
  };

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: 'easeOutQuart',
    },
    scales: {
      x: {
        type: 'linear',
        title: {
          display: true,
          text: 'Independent Variable (x)',
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' },
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.08)',
        },
        ticks: {
          color: '#cbd5e1',
          font: { family: 'Fira Code', size: 11 },
        },
      },
      y: {
        type: 'linear',
        title: {
          display: true,
          text: 'Dependent Variable y = f(x)',
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' },
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.08)',
        },
        ticks: {
          color: '#cbd5e1',
          font: { family: 'Fira Code', size: 11 },
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#f8fafc',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: 'bold' },
          usePointStyle: true,
          boxWidth: 8,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function (context) {
            const label = context.dataset.label || '';
            const val = context.parsed.y;
            return `${label}: (${context.parsed.x}, ${val.toFixed(4)})`;
          },
        },
      },
    },
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
            <LineChart className="w-4 h-4" />
            <span>Graphical Visualization</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Polynomial & Tangent Derivative Plot
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 font-mono">
          <span>Slope m = f'({targetX}) = {result.firstDerivativeValue.toFixed(4)}</span>
        </div>
      </div>

      {/* Chart Canvas Box */}
      <div className="h-[380px] sm:h-[450px] w-full relative p-2 rounded-xl bg-slate-950/60 border border-white/5">
        <Line data={chartData} options={chartOptions} />
      </div>

      {/* Footer Info */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-indigo-400" />
          <span>The red dashed tangent line visualizes the rate of change (derivative) at target point x = {targetX}.</span>
        </div>
        <span className="font-mono text-indigo-300 font-bold hidden sm:inline">Chart.js Engine</span>
      </div>
    </div>
  );
};
