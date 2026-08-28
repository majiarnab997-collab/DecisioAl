import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AIRecommendation from '../components/decision/AIRecommendation';
import ScoreChart from '../components/decision/ScoreChart';
import CriteriaTable from '../components/decision/CriteriaTable';
import DecisionMatrix from '../components/decision/DecisionMatrix';
import { RiskMatrix } from '../components/decision/RiskCard';
import WhatIfPanel from '../components/decision/WhatIfPanel';
import { Badge } from '../components/common/Card';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';
import decisionService from '../services/decisionService';
import {
  ArrowLeft,
  Sparkles,
  Award,
  BarChart3,
  ShieldAlert,
  Sliders,
  Calendar,
  Layers,
  Cpu,
  RefreshCw,
  Printer,
  Table,
  CheckCircle2,
} from 'lucide-react';

export const AnalysisPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [decision, setDecision] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'matrix' | 'risks' | 'what-if'

  const fetchDecision = async () => {
    try {
      setIsLoading(true);
      const res = await decisionService.getDecisionById(id);
      if (res.success && res.data) {
        setDecision(res.data);
      }
    } catch (err) {
      console.error('Error fetching decision:', err);
      showToast('Failed to load decision analysis', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDecision();
  }, [id]);

  const handleRunAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await decisionService.analyzeDecision(id);
      if (res.success && res.data) {
        setDecision(res.data);
        showToast('Gemini AI Decision Intelligence analysis completed!', 'success');
      }
    } catch (err) {
      console.error('Error running AI analysis:', err);
      showToast('AI analysis encountered an error. Falling back to deterministic reasoning.', 'warning');
      fetchDecision();
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading comprehensive decision intelligence report..." />
        </main>
        <Footer />
      </div>
    );
  }

  if (!decision) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Decision Not Found</h2>
          <p className="text-sm text-slate-500 mb-6">
            The requested decision could not be found or you do not have permission to view it.
          </p>
          <Link to="/decisions">
            <Button variant="primary" icon={ArrowLeft}>
              Back to My Decisions
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const topOption = decision.ranking?.[0];
  const topScore = topOption?.score || 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Navigation Breadcrumb & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/decisions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Decisions</span>
          </Link>

          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="secondary"
              size="sm"
              icon={Printer}
              onClick={handlePrint}
              className="print:hidden"
            >
              Export / Print Report
            </Button>

            <Button
              variant="primary"
              size="sm"
              icon={RefreshCw}
              isLoading={isAnalyzing}
              onClick={handleRunAIAnalysis}
              className="print:hidden"
            >
              Re-Analyze with Gemini AI
            </Button>
          </div>
        </div>

        {/* Decision Title & Header Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="indigo" size="md">
              {decision.category || 'Education'}
            </Badge>
            <span className="text-xs font-semibold text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">
              Created on {new Date(decision.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {decision.title}
          </h1>

          <div className="pt-1">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Objective:
            </p>
            <p className="text-sm font-medium text-slate-800 mt-0.5 leading-relaxed">
              {decision.objective}
            </p>
          </div>

          {decision.description && (
            <p className="text-xs text-slate-500 pt-1 border-t border-slate-100">
              {decision.description}
            </p>
          )}
        </div>

        {/* ========================================================= */}
        {/* Flagship Section 1: AI Recommendation Hero Banner */}
        {/* ========================================================= */}
        <AIRecommendation
          recommendation={decision.aiRecommendation || {}}
          isAnalyzing={isAnalyzing}
          onReAnalyze={handleRunAIAnalysis}
          topScore={topScore}
        />

        {/* Section Tabs Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1 text-xs font-bold print:hidden">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-indigo-600 text-indigo-600 bg-white shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Scores & Leaderboard
          </button>

          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'matrix'
                ? 'border-indigo-600 text-indigo-600 bg-white shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Table className="w-4 h-4" />
            Data Matrix & Criteria
          </button>

          <button
            onClick={() => setActiveTab('risks')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'risks'
                ? 'border-indigo-600 text-indigo-600 bg-white shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Risk Matrix ({decision.riskAnalysis?.length || 0})
          </button>

          <button
            onClick={() => setActiveTab('what-if')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'what-if'
                ? 'border-indigo-600 text-indigo-600 bg-white shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sliders className="w-4 h-4" />
            What-If Simulator
          </button>
        </div>

        {/* ========================================================= */}
        {/* Tab 1: Scores & Leaderboard */}
        {/* ========================================================= */}
        {(activeTab === 'overview' || activeTab === 'all') && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Recharts Bar Chart */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-slate-900 text-base">
                      Deterministic Score Comparison
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Scale: 0 – 100 points
                  </span>
                </div>
                <ScoreChart data={decision.calculatedScores || []} height={300} />
              </div>

              {/* Right Column: Ranked Leaderboard */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Ranked Leaderboard
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {decision.ranking?.map((item) => {
                    const isLeader = item.rank === 1;
                    const diff = (topScore - item.score).toFixed(1);

                    return (
                      <div
                        key={item.alternativeId}
                        className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                          isLeader
                            ? 'bg-indigo-50/70 border-indigo-300 shadow-sm'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-xs ${
                              isLeader
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            #{item.rank}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-xs sm:text-sm">
                              {item.alternativeName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Weighted utility: <strong className="text-slate-800">{item.score}</strong> / 100
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          {isLeader ? (
                            <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full">
                              🏆 Winner
                            </span>
                          ) : (
                            <span className="text-xs font-semibold text-rose-500">
                              -{diff} pts
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* Tab 2: Decision Matrix & Criteria */}
        {/* ========================================================= */}
        {(activeTab === 'matrix' || activeTab === 'all') && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Table className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Decision Matrix (Raw Values)
                  </h3>
                </div>
              </div>
              <DecisionMatrix
                alternatives={decision.alternatives || []}
                criteria={decision.criteria || []}
                readOnly={true}
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Cpu className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base">
                  Criteria Specifications & Importance Weights
                </h3>
              </div>
              <CriteriaTable criteria={decision.criteria || []} showWeights={true} />
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* Tab 3: Risk Matrix */}
        {/* ========================================================= */}
        {(activeTab === 'risks' || activeTab === 'all') && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Automated Risk Analysis Matrix
                  </h3>
                  <p className="text-xs text-slate-500">
                    Rule-based detection of single-factor dominance, high costs, and margin fragility.
                  </p>
                </div>
              </div>
            </div>

            <RiskMatrix risks={decision.riskAnalysis || []} />
          </div>
        )}

        {/* ========================================================= */}
        {/* Tab 4: What-If Sensitivity Simulator */}
        {/* ========================================================= */}
        {(activeTab === 'what-if' || activeTab === 'all') && (
          <WhatIfPanel decision={decision} onDecisionUpdated={fetchDecision} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AnalysisPage;
