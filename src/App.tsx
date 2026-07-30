import React, { useState, useEffect } from 'react';
import { NavTab, CalculationResult, SampleDataset } from './types';
import { calculateNumericalDifferentiation } from './utils/mathEngine';
import { SAMPLE_DATASETS } from './utils/sampleData';
import { printReport, downloadCSV, copyResultSummary } from './utils/exportUtils';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TheorySection } from './components/TheorySection';
import { CalculatorSection } from './components/CalculatorSection';
import { DifferenceTable } from './components/DifferenceTable';
import { StepSimulation } from './components/StepSimulation';
import { ChartVisualization } from './components/ChartVisualization';
import { AlgorithmSection } from './components/AlgorithmSection';
import { FlowchartSection } from './components/FlowchartSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage, ToastType } from './components/Toast';
import { MathView } from './components/MathView';

import {
  Calculator,
  Printer,
  Download,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
  BarChart2,
  Clock,
  Layers,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Initialize with default sample calculation on load
  useEffect(() => {
    const defaultSample = SAMPLE_DATASETS[0];
    const initialResult = calculateNumericalDifferentiation(
      defaultSample.points,
      defaultSample.targetX,
      defaultSample.recommendedMethod,
      defaultSample.order
    );
    setCalculationResult(initialResult);
  }, []);

  // Theme toggle handler
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  // Toast notifier
  const showToast = (type: ToastType, title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printReport();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Calculation complete handler
  const handleCalculationComplete = (result: CalculationResult) => {
    setCalculationResult(result);
    // Smooth scroll to result panel if in calculator tab
    const resultElement = document.getElementById('results-anchor');
    if (resultElement) {
      resultElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Load sample dataset
  const handleLoadSample = (sample: SampleDataset) => {
    const result = calculateNumericalDifferentiation(
      sample.points,
      sample.targetX,
      sample.recommendedMethod,
      sample.order
    );
    setCalculationResult(result);
    showToast('success', 'Preset Calculated', `Evaluated "${sample.name}" at x = ${sample.targetX}.`);
  };

  // Copy summary handler
  const handleCopySummary = () => {
    if (!calculationResult) return;
    copyResultSummary(calculationResult);
    setCopiedSummary(true);
    showToast('success', 'Copied Summary', 'Formatted numerical differentiation report copied.');
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Toast Manager */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Top Glass Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="transition-all duration-300 pb-16">
        {/* Tab 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-fade-in">
            <HeroSection onNavigate={setActiveTab} onLoadSample={handleLoadSample} />

            {/* Live Calculation Quick Results Preview */}
            {calculationResult && (
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="text-center space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
                    Active Computation Results
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Newton {calculationResult.method === 'forward' ? 'Forward' : 'Backward'} Output Overview
                  </h2>
                </div>

                {/* Primary Result Banner Card */}
                <div className="glass-card p-6 sm:p-8 rounded-2xl border border-indigo-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="md:col-span-2 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>Calculated Derivative f{calculationResult.order === 1 ? "'" : "''"}(x)</span>
                      </div>
                      <div className="text-4xl sm:text-5xl font-black text-white tracking-tight font-mono">
                        {calculationResult.derivativeValue.toFixed(6)}
                      </div>
                      <div className="text-xs text-slate-300 flex items-center gap-2 font-mono">
                        <span>Target Point x = {calculationResult.targetX}</span>
                        <span>•</span>
                        <span>h = {calculationResult.h}</span>
                        <span>•</span>
                        <span>Param {calculationResult.method === 'forward' ? 'u' : 'v'} = {calculationResult.u.toFixed(4)}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 p-4 rounded-xl bg-slate-950/60 border border-white/10 text-xs text-slate-300">
                      <div className="font-bold text-indigo-300">Used Derivative Formula:</div>
                      <div className="overflow-x-auto text-indigo-200">
                        <MathView math={calculationResult.formulaLatex} />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={handleCopySummary}
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        {copiedSummary ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedSummary ? 'Copied Report' : 'Copy Summary'}</span>
                      </button>

                      <button
                        onClick={() => printReport()}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print / PDF Report</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Difference Table & Chart Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <DifferenceTable result={calculationResult} />
                  <ChartVisualization result={calculationResult} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: THEORY */}
        {activeTab === 'theory' && <TheorySection />}

        {/* Tab 3: CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="space-y-12 animate-fade-in">
            <CalculatorSection
              onCalculationComplete={handleCalculationComplete}
              showToast={showToast}
            />

            {calculationResult && (
              <div id="results-anchor" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Result Summary Bar */}
                <div className="glass-card p-6 sm:p-8 rounded-2xl border border-indigo-500/30 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
                        Computation Complete
                      </div>
                      <h3 className="text-2xl font-extrabold text-white">
                        Numerical Derivative Result
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => printReport()}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-panel text-xs font-bold text-slate-200 hover:text-white transition-all cursor-pointer"
                      >
                        <Printer className="w-4 h-4 text-indigo-400" />
                        <span>Print Report</span>
                      </button>

                      <button
                        onClick={() => downloadCSV(calculationResult)}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 text-xs font-bold transition-all cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-white/10">
                      <div className="text-xs text-slate-400 font-medium mb-1">Target Point (x)</div>
                      <div className="text-xl font-bold font-mono text-white">{calculationResult.targetX}</div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/60 border border-indigo-500/30">
                      <div className="text-xs text-indigo-300 font-medium mb-1">
                        1st Derivative f'({calculationResult.targetX})
                      </div>
                      <div className="text-2xl font-black font-mono text-indigo-400">
                        {calculationResult.firstDerivativeValue.toFixed(6)}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/60 border border-purple-500/30">
                      <div className="text-xs text-purple-300 font-medium mb-1">
                        2nd Derivative f''({calculationResult.targetX})
                      </div>
                      <div className="text-2xl font-black font-mono text-purple-400">
                        {calculationResult.secondDerivativeValue.toFixed(6)}
                      </div>
                    </div>
                  </div>
                </div>

                <DifferenceTable result={calculationResult} />
                <StepSimulation result={calculationResult} showToast={showToast} />
                <ChartVisualization result={calculationResult} />
              </div>
            )}
          </div>
        )}

        {/* Tab 4: SIMULATION */}
        {activeTab === 'simulation' && calculationResult && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-8">
            <StepSimulation result={calculationResult} showToast={showToast} />
            <DifferenceTable result={calculationResult} />
          </div>
        )}

        {/* Tab 5: ALGORITHMS */}
        {activeTab === 'algorithms' && <AlgorithmSection showToast={showToast} />}

        {/* Tab 6: FLOWCHART */}
        {activeTab === 'flowchart' && <FlowchartSection />}

        {/* Tab 7: ABOUT */}
        {activeTab === 'about' && <AboutSection />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setActiveTab}
        onPrint={printReport}
        onDownloadCSV={calculationResult ? () => downloadCSV(calculationResult) : undefined}
      />
    </div>
  );
}
