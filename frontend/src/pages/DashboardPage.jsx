import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import analyticsService from '../services/analyticsService';
import decisionService from '../services/decisionService';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import { Badge } from '../components/common/Card';
import Button from '../components/common/Button';
import ScoreChart from '../components/decision/ScoreChart';
import {
  FolderKanban,
  PlusCircle,
  Sparkles,
  Award,
  TrendingUp,
  Brain,
  ShieldCheck,
  ArrowRight,
  School,
  BarChart3,
  Calendar,
  Layers,
  Upload,
} from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [analytics, setAnalytics] = useState(null);
  const [recentDecisions, setRecentDecisions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [analyticsRes, decisionsRes] = await Promise.all([
        analyticsService.getUserAnalytics(),
        decisionService.getDecisions({ sort: 'createdAt_desc' }),
      ]);

      if (analyticsRes.success) {
        setAnalytics(analyticsRes.data);
      }

      if (decisionsRes.success) {
        setRecentDecisions(decisionsRes.data.slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      showToast('Failed to load dashboard metrics', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" text="Loading your decision intelligence dashboard..." />
        </main>
        <Footer />
      </div>
    );
  }

  const totalDecisions = analytics?.totalDecisions || 0;
  const completedAnalyses = analytics?.completedAnalyses || 0;
  const avgScore = analytics?.averageScore || 0;
  const avgConfidence = analytics?.averageConfidence || 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] || 'Decider'} 👋
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Here is your decision intelligence summary and active multi-criteria evaluations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/decisions/new">
              <Button variant="secondary" icon={Upload} size="md">
                Upload CSV / Excel
              </Button>
            </Link>
            <Link to="/decisions/new">
              <Button variant="primary" icon={PlusCircle} size="md">
                New Decision
              </Button>
            </Link>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Decisions */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Decisions
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {totalDecisions}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Active decision models</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FolderKanban className="w-6 h-6" />
            </div>
          </div>

          {/* Completed AI Analyses */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                AI Analyses
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {completedAnalyses}
              </h3>
              <p className="text-[11px] text-emerald-600 mt-0.5 font-medium">
                {totalDecisions > 0 ? `${Math.round((completedAnalyses / totalDecisions) * 100)}% analyzed` : 'Ready to analyze'}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Brain className="w-6 h-6" />
            </div>
          </div>

          {/* Average Utility Score */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Avg Top Score
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {avgScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Top alternative utility</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
          </div>

          {/* Average AI Confidence */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Avg Confidence
              </p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                {avgConfidence}%
              </h3>
              <p className="text-[11px] text-indigo-600 mt-0.5 font-medium">Model reliability</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Primary Demonstration Action Banner */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-900 rounded-2xl p-6 sm:p-7 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold">
              <School className="w-3.5 h-3.5" /> Hackathon Primary Use Case
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Primary Demo: "Choosing the Best College for CSE"
            </h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              Launch a full multi-criteria evaluation comparing Stanford, UC Berkeley, Carnegie Mellon, UW, and MIT across 8 weighted criteria with live sensitivity sliders.
            </p>
          </div>

          <Link to="/decisions/new">
            <Button
              variant="primary"
              size="md"
              className="bg-white text-indigo-900 hover:bg-indigo-50 border-0 font-bold shadow whitespace-nowrap"
            >
              Start College Selection
            </Button>
          </Link>
        </div>

        {/* Recent Decisions Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Recent Decisions</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Overview of latest decision models and explainable recommendations
              </p>
            </div>

            <Link
              to="/decisions"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All ({totalDecisions})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentDecisions.length === 0 ? (
            <div className="p-8">
              <EmptyState
                icon={FolderKanban}
                title="No decisions found"
                description="Create your first structured decision model to compare alternatives with mathematical certainty."
                action={
                  <Link to="/decisions/new">
                    <Button variant="primary" size="sm" icon={PlusCircle}>
                      Create New Decision
                    </Button>
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
                <thead className="bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-6 py-3.5">Decision Title</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Top Recommendation</th>
                    <th className="px-6 py-3.5 text-center">Utility Score</th>
                    <th className="px-6 py-3.5 text-center">AI Confidence</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {recentDecisions.map((d) => {
                    const topAlt = d.ranking?.[0];
                    const recName = d.aiRecommendation?.recommendedOption || topAlt?.alternativeName || 'Pending';
                    const score = topAlt?.score || 0;
                    const confidence = d.aiRecommendation?.confidence || d.confidence || 0;
                    const dateStr = new Date(d.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    });

                    return (
                      <tr key={d._id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900 max-w-xs truncate">
                          <Link to={`/decisions/${d._id}/analysis`} className="hover:text-indigo-600 transition-colors">
                            {d.title}
                          </Link>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="indigo" size="sm">
                            {d.category || 'Education'}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-800">
                          {recName}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                            {score}/100
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {confidence > 0 ? (
                            <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              {confidence}%
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-500">{dateStr}</td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            to={`/decisions/${d._id}/analysis`}
                            className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            <span>Analysis</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardPage;
