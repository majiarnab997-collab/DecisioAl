import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Logo from '../components/common/Logo';
import {
  Sparkles,
  Cpu,
  ShieldCheck,
  Sliders,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  School,
  Laptop,
  Briefcase,
  Layers,
  ChevronRight,
  TrendingUp,
  Brain,
} from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden bg-white border-b border-slate-200/80">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-bold text-indigo-700 mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Decision Intelligence Platform
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight md:leading-none">
            Make Better Decisions with <span className="text-indigo-600">Intelligence</span>, Not Guesswork.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            DecisioAI combines structured data, mathematical scoring, automated risk modeling, sensitivity analysis, and explainable AI reasoning to help you make clearer, data-backed decisions.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-all hover:scale-[1.02]"
            >
              <span>Create Your Decision</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-sm transition-all"
            >
              See How It Works
            </a>
          </div>

          {/* Value Proof Badges */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Deterministic Scoring Engine
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Google Gemini Explainable AI
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-600" /> Live Sensitivity What-If Simulator
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Flow / Architecture Showcase */}
      <section id="how-it-works" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest mb-2">
              Decision Intelligence Pipeline
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900">
              From Raw Criteria to Explainable Choice
            </h3>
            <p className="mt-3 text-slate-600 text-sm">
              The AI never replaces mathematical logic. Our system calculates deterministic normalized scores first, then invokes Gemini AI for deep qualitative interpretation.
            </p>
          </div>

          {/* 4 Steps Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-sm">
                01
              </div>
              <h4 className="font-bold text-slate-900 text-base">Structured Input</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Define alternatives and criteria, assign importance weights totaling 100%, and enter metrics in the decision matrix.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-sm">
                02
              </div>
              <h4 className="font-bold text-slate-900 text-base">Deterministic Scoring</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Mathematical SAW algorithm normalizes higher/lower criteria and computes unambiguous, verified ranking scores (0-100).
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-sm">
                03
              </div>
              <h4 className="font-bold text-slate-900 text-base">Risk & Stability</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated risk engine flags single-factor dominance, high cost exposure, and calculates decision stability indices.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                04
              </div>
              <h4 className="font-bold text-slate-900 text-base">AI Reasoning</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Gemini 3.7 AI analyst interprets the mathematical findings to deliver explainable rationales, trade-offs, and what-if sensitivity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Use Case Showcase (Best College for CSE) */}
      <section id="use-cases" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
                <School className="w-4 h-4" /> Primary Demonstration Use Case
              </div>
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Choosing the Best College for CSE
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Students and parents face complex multi-criteria decisions balancing tuition debt against career placement, faculty research, and geographic startup hubs.
              </p>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Compares Stanford, UC Berkeley, Carnegie Mellon, UW, and MIT.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>8 weighted criteria (Placement, Fees, Curriculum, AI/ML, Location, etc.).</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Live sensitivity testing for out-of-state vs in-state tuition shifts.</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
                >
                  <span>Explore Demo Decision</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Card Mockup Preview */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-card space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                  <span className="text-xs font-bold text-slate-700 ml-2">
                    Decision Analysis — College for CSE
                  </span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  Status: Analyzed
                </span>
              </div>

              {/* Mini AI Banner */}
              <div className="p-4 bg-indigo-900 text-white rounded-xl space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-indigo-300 font-semibold">AI Recommendation:</span>
                  <span className="text-emerald-400 font-bold">92% Confidence</span>
                </div>
                <p className="text-lg font-bold text-white">Stanford University (#1, 91.8/100)</p>
                <p className="text-xs text-indigo-200 line-clamp-2">
                  Dominant Silicon Valley tech ecosystem and AI research offset high tuition costs, delivering top placement ROI.
                </p>
              </div>

              {/* Mini comparison bars */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Stanford University</span>
                  <span className="text-indigo-600 font-bold">91.8 pts</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '91.8%' }}></div>
                </div>

                <div className="flex justify-between font-semibold text-slate-700 pt-1">
                  <span>UC Berkeley</span>
                  <span className="text-slate-600 font-bold">89.4 pts (-2.4)</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-slate-400 h-2 rounded-full" style={{ width: '89.4%' }}></div>
                </div>

                <div className="flex justify-between font-semibold text-slate-700 pt-1">
                  <span>Carnegie Mellon</span>
                  <span className="text-slate-600 font-bold">88.1 pts (-3.7)</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-slate-400 h-2 rounded-full" style={{ width: '88.1%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest mb-2">
              Powerful Core Features
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900">
              Architected for Precision & Explainability
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Mathematical Scoring</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Simple Additive Weighting (SAW) normalization handles differing metrics, unit scales, and bidirectional criteria without hallucination.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Automated Risk Engine</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Identifies critical criteria deficits, narrow score margins, and high-cost exposure to alert you before committing to a decision.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">What-If Sensitivity</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Adjust criteria weights with live sliders to see ranking reversals in real time and measure overall decision stability indices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Brain className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Explainable AI (XAI)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gemini 3.7 articulates key strengths, weaknesses, trade-offs, and conditions that would cause the runner-up to become optimal.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Universal Category Engine</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fully dynamic schema supports Colleges, Laptops, Career Choices, SaaS Software, Vendors, and Personal Capital investments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Decision History & Analytics</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Track past choices over time, evaluate confidence trends, and maintain an auditable repository of personal and team decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Ready to make your next high-stakes decision?
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            Experience the clarity of deterministic multi-criteria analysis combined with state-of-the-art AI reasoning.
          </p>
          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:scale-[1.02]"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
