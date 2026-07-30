import React from 'react';
import { NavTab } from '../types';
import { Sigma, Printer, Download, Share2, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
  onPrint: () => void;
  onDownloadCSV?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onPrint, onDownloadCSV }) => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 mt-16 py-12 px-4 sm:px-6 lg:px-8 no-print">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Brand column */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white">
              <Sigma className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold text-white">NumDiff<span className="text-indigo-400">Pro</span></span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Numerical Differentiation Calculator implementing Newton Forward & Backward Difference Methods.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Navigation</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button>
            </li>
            <li>
              <button onClick={() => onNavigate('theory')} className="hover:text-white transition-colors">Mathematical Theory</button>
            </li>
            <li>
              <button onClick={() => onNavigate('calculator')} className="hover:text-white transition-colors">Calculator & Data Input</button>
            </li>
            <li>
              <button onClick={() => onNavigate('simulation')} className="hover:text-white transition-colors">Step-by-Step Trace</button>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Core Modules</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => onNavigate('algorithms')} className="hover:text-white transition-colors">Pseudocode Specification</button>
            </li>
            <li>
              <button onClick={() => onNavigate('flowchart')} className="hover:text-white transition-colors">Decision Flowchart</button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Presentation Guide</button>
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Export Options</h4>
          <div className="space-y-2 text-xs">
            <button
              onClick={onPrint}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl glass-panel text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-indigo-400" />
              <span>Print / Download PDF</span>
            </button>
            {onDownloadCSV && (
              <button
                onClick={onDownloadCSV}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl glass-panel text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Export Result CSV</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          © {new Date().getFullYear()} Numerical Differentiation Engine. Academic Presentation Suite.
        </div>
        <div className="flex items-center gap-1">
          <span>Crafted for University Numerical Analysis</span>
        </div>
      </div>
    </footer>
  );
};
