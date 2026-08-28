import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Network, Sparkles, Shield, Cpu, Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <Logo />
            <p className="text-sm text-slate-600 max-w-sm">
              Smarter decisions powered by deterministic mathematical scoring, automated risk modeling, sensitivity analysis, and explainable AI reasoning.
            </p>
            <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" /> Mathematical SAW Engine
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Gemini 3.7 AI Analyst
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="/#how-it-works" className="hover:text-indigo-600 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#features" className="hover:text-indigo-600 transition-colors">
                  Features & Scoring
                </a>
              </li>
              <li>
                <a href="/#use-cases" className="hover:text-indigo-600 transition-colors">
                  Use Cases & Presets
                </a>
              </li>
              <li>
                <Link to="/decisions/new" className="hover:text-indigo-600 transition-colors">
                  New Decision Wizard
                </Link>
              </li>
            </ul>
          </div>

          {/* Technical & Compliance */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Decision Science</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Deterministic MCDA</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Explainable AI (XAI)</span>
              </li>
              <li>
                <span className="text-xs text-slate-500">
                  Built for Decision Intelligence Hackathons & Multi-Criteria Selection.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DecisioAI. Built for Decision Intelligence.</p>
          <p className="flex items-center gap-4">
            <span>Deterministic Scoring • Explainable AI • Sensitivity Analysis</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
