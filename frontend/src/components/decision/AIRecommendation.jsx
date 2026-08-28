import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertTriangle,
  Scale,
  RefreshCw,
  HelpCircle,
  TrendingUp,
  Brain,
  ShieldCheck,
} from 'lucide-react';
import ConfidenceMeter from './ConfidenceMeter';
import Button from '../common/Button';

export const AIRecommendation = ({
  recommendation = {},
  isAnalyzing = false,
  onReAnalyze,
  topScore = 0,
}) => {
  const [loadingStep, setLoadingStep] = useState(0);

  // Rotating loading messages for real AI analysis progress
  useEffect(() => {
    if (!isAnalyzing) return;
    const steps = [
      'Analyzing your decision structure...',
      'Evaluating multi-criteria alternatives...',
      'Assessing risk profiles & trade-offs...',
      'Synthesizing explainable recommendation...',
    ];

    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % steps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isAnalyzing]);

  if (isAnalyzing) {
    const steps = [
      'Analyzing your decision structure...',
      'Evaluating multi-criteria alternatives...',
      'Assessing risk profiles & trade-offs...',
      'Synthesizing explainable recommendation with Gemini 3.7...',
    ];

    return (
      <div className="bg-gradient-to-br from-indigo-50/70 via-white to-indigo-50/40 border border-indigo-200 rounded-2xl p-8 text-center shadow-sm">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-4 shadow-md shadow-indigo-200 animate-bounce">
          <Brain className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          DecisioAI Intelligence Analyst
        </h3>
        <p className="text-sm font-semibold text-indigo-600 mb-4 animate-pulse">
          {steps[loadingStep]}
        </p>
        <div className="max-w-xs mx-auto bg-slate-200 rounded-full h-2 overflow-hidden">
          <div className="bg-indigo-600 h-2 rounded-full animate-indeterminate"></div>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Executing deterministic cross-validation & Gemini reasoning pipeline
        </p>
      </div>
    );
  }

  const {
    recommendedOption = 'Top Alternative',
    summary = '',
    reasoning = [],
    strengths = [],
    weaknesses = [],
    risks = [],
    tradeoffs = [],
    confidence = 85,
    keyFactors = [],
    alternativeConsideration = '',
    whatCouldChangeTheDecision = [],
  } = recommendation;

  return (
    <div className="space-y-6">
      {/* Hero Recommendation Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        {/* Background decorative watermark */}
        <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 opacity-10 pointer-events-none">
          <Brain className="w-80 h-80" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-indigo-700/50">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-xs font-semibold text-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              AI Decision Intelligence Recommendation
            </div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {recommendedOption}
              </h2>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-400 text-slate-950 shadow-sm">
                Rank #1
              </span>
            </div>
            <p className="text-xs text-indigo-200">
              Optimal mathematical utility score: <strong className="text-white text-sm">{topScore}/100</strong>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="bg-indigo-950/60 p-3.5 rounded-xl border border-indigo-700/40">
              <p className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider mb-1.5">
                Model Confidence
              </p>
              <ConfidenceMeter confidence={confidence} />
            </div>

            {onReAnalyze && (
              <button
                onClick={onReAnalyze}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-indigo-900 hover:bg-indigo-50 shadow transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
                Re-Analyze with AI
              </button>
            )}
          </div>
        </div>

        {/* Executive Summary */}
        {summary && (
          <div className="mt-5 text-sm sm:text-base text-indigo-100/90 leading-relaxed font-normal">
            {summary}
          </div>
        )}

        {/* Key Decision Drivers */}
        {keyFactors.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2 pt-4 border-t border-indigo-700/40">
            <span className="text-xs font-semibold text-indigo-300">Key Drivers:</span>
            {keyFactors.map((kf, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-950/70 border border-indigo-600/40 text-white"
              >
                {kf}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Structured Explainability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Why This Option? */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900 font-bold text-sm">
            <Award className="w-4 h-4 text-indigo-600" />
            <h3>Why This Option? (Analytical Reasoning)</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600">
            {reasoning.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 flex-shrink-0"></span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Trade-offs & Concessions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900 font-bold text-sm">
            <Scale className="w-4 h-4 text-amber-600" />
            <h3>Trade-offs & Critical Concessions</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600">
            {tradeoffs.map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Strengths */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h3>Key Strengths</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            {strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses & Limitations */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <h3>Weaknesses & Known Deficits</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            {weaknesses.map((w, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">⚠</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Alternative Consideration & Sensitivity Scenarios */}
      {(alternativeConsideration || (whatCouldChangeTheDecision && whatCouldChangeTheDecision.length > 0)) && (
        <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2 text-indigo-950 font-bold text-sm">
            <TrendingUp className="w-4 h-4 text-indigo-600" />
            <h3>What Could Change the Decision?</h3>
          </div>
          {alternativeConsideration && (
            <p className="text-xs text-slate-700 leading-relaxed mb-3">
              <strong className="text-indigo-900">Runner-Up Viability:</strong> {alternativeConsideration}
            </p>
          )}
          {whatCouldChangeTheDecision && whatCouldChangeTheDecision.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider">
                Key Sensitivity Trigger Points:
              </p>
              <ul className="space-y-1 text-xs text-slate-600">
                {whatCouldChangeTheDecision.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* AI Advisory Disclaimer */}
      <div className="flex items-start gap-2 p-3 bg-slate-100/70 rounded-lg text-slate-500 text-[11px]">
        <ShieldCheck className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
        <span>
          <strong>Decision Support Notice:</strong> AI recommendations are decision-support suggestions based on mathematical scoring and the user-provided criteria. They should be used to augment human judgment rather than replace it.
        </span>
      </div>
    </div>
  );
};

export default AIRecommendation;
