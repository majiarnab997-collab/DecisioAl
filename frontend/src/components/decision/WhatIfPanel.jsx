import React, { useState, useEffect, useMemo } from 'react';
import { Sliders, RotateCcw, Save, TrendingUp, AlertTriangle, ArrowUp, ArrowDown, Minus, Check, Gauge } from 'lucide-react';
import Button from '../common/Button';
import { useToast } from '../../context/ToastContext';
import decisionService from '../../services/decisionService';

export const WhatIfPanel = ({ decision, onDecisionUpdated }) => {
  const { showToast } = useToast();
  const [weights, setWeights] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [whatIfResult, setWhatIfResult] = useState(null);

  // Initialize weights from decision criteria
  useEffect(() => {
    if (decision?.criteria) {
      const initial = {};
      decision.criteria.forEach((c) => {
        initial[c.id] = c.weight;
      });
      setWeights(initial);
    }
  }, [decision]);

  // Compute total weight
  const totalWeight = useMemo(() => {
    return Object.values(weights).reduce((sum, w) => sum + Number(w || 0), 0);
  }, [weights]);

  const isValidTotal = Math.abs(totalWeight - 100) < 0.5;

  // Run local simulation when weights change
  useEffect(() => {
    if (!decision || !decision.alternatives || !decision.criteria || !isValidTotal) return;

    const runSimulation = async () => {
      try {
        const res = await decisionService.whatIfAnalysis(decision._id, weights, false);
        if (res.success && res.data) {
          setWhatIfResult(res.data);
        }
      } catch (err) {
        console.error('What-If simulation error:', err);
      }
    };

    const timer = setTimeout(runSimulation, 150);
    return () => clearTimeout(timer);
  }, [weights, decision, isValidTotal]);

  const handleSliderChange = (criterionId, val) => {
    setWeights((prev) => ({
      ...prev,
      [criterionId]: Number(val),
    }));
  };

  const handleAutoBalance = () => {
    const keys = Object.keys(weights);
    if (keys.length === 0) return;
    const currentSum = Object.values(weights).reduce((a, b) => a + Number(b || 0), 0) || 1;
    const balanced = {};
    let running = 0;
    keys.forEach((key, idx) => {
      if (idx === keys.length - 1) {
        balanced[key] = Math.max(0, 100 - running);
      } else {
        const val = Math.round((weights[key] / currentSum) * 100);
        balanced[key] = val;
        running += val;
      }
    });
    setWeights(balanced);
    showToast('Weights auto-balanced to 100%', 'info');
  };

  const handleReset = () => {
    if (decision?.criteria) {
      const initial = {};
      decision.criteria.forEach((c) => {
        initial[c.id] = c.weight;
      });
      setWeights(initial);
      showToast('Weights reset to original decision values', 'info');
    }
  };

  const handleSaveScenario = async () => {
    if (!isValidTotal) {
      showToast('Total weights must sum to exactly 100% before saving', 'error');
      return;
    }

    setIsSaving(true);
    try {
      const res = await decisionService.whatIfAnalysis(decision._id, weights, true);
      if (res.success) {
        showToast('Scenario saved as new base decision', 'success');
        if (onDecisionUpdated) {
          onDecisionUpdated();
        }
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save scenario', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const currentLeader = whatIfResult?.ranking?.[0];
  const previousLeader = decision?.ranking?.[0];
  const leaderChanged = whatIfResult?.leaderChanged;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                What-If & Sensitivity Simulator
              </h3>
              <p className="text-xs text-slate-500">
                Adjust criteria weights to test decision sensitivity and observe live rank movements.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${
              isValidTotal
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'
            }`}
          >
            Total Weight: {totalWeight.toFixed(0)}%
          </div>

          <Button variant="secondary" size="sm" onClick={handleAutoBalance}>
            Auto-Balance 100%
          </Button>

          <Button variant="ghost" size="sm" onClick={handleReset} icon={RotateCcw}>
            Reset
          </Button>
        </div>
      </div>

      {/* Leader Shift Banner */}
      {leaderChanged && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 text-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-sm text-amber-950">
              🚨 Ranking Inversion Detected!
            </p>
            <p>
              Under this weight configuration, <strong>{currentLeader?.alternativeName}</strong> (Score: {currentLeader?.score}) has overtaken <strong>{previousLeader?.alternativeName}</strong> as the #1 ranked option.
            </p>
          </div>
        </div>
      )}

      {/* Main Grid: Sliders on Left, Live Ranking on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sliders Column */}
        <div className="lg:col-span-7 space-y-4">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Weight Distribution
          </h4>
          <div className="space-y-3.5">
            {decision?.criteria?.map((c) => {
              const currentVal = weights[c.id] !== undefined ? weights[c.id] : c.weight;
              return (
                <div key={c.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{c.name}</span>
                    <span className="font-bold text-indigo-600 text-sm">{currentVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={currentVal}
                    onChange={(e) => handleSliderChange(c.id, e.target.value)}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>0% (Ignore)</span>
                    <span>Original: {c.weight}%</span>
                    <span>100% (Dominant)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Simulation Results Column */}
        <div className="lg:col-span-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Simulated Ranking
          </h4>

          {whatIfResult ? (
            <div className="space-y-2.5">
              {whatIfResult.ranking.map((item) => {
                const isFirst = item.rank === 1;
                return (
                  <div
                    key={item.alternativeId}
                    className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                      isFirst
                        ? 'bg-indigo-50/70 border-indigo-300 shadow-sm'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                          isFirst ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        #{item.rank}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs truncate max-w-[150px]">
                          {item.alternativeName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Score: <strong className="text-slate-800">{item.score}</strong>/100
                        </p>
                      </div>
                    </div>

                    {/* Rank delta pill */}
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {item.rankChange > 0 ? (
                        <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <ArrowUp className="w-3 h-3 mr-0.5" /> +{item.rankChange}
                        </span>
                      ) : item.rankChange < 0 ? (
                        <span className="flex items-center text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                          <ArrowDown className="w-3 h-3 mr-0.5" /> {item.rankChange}
                        </span>
                      ) : (
                        <span className="flex items-center text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200">
                          <Minus className="w-3 h-3" /> No Change
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-slate-400">
              Simulating sensitivity...
            </div>
          )}

          {/* Decision Stability Card */}
          {decision?.decisionStability && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 mt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Gauge className="w-4 h-4 text-indigo-600" />
                  <span>Base Decision Stability</span>
                </div>
                <span className="text-xs font-extrabold px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded">
                  {decision.decisionStability.stabilityScore}%
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {decision.decisionStability.sensitivityAnalysis}
              </p>
            </div>
          )}

          {/* Save Scenario Action */}
          <div className="pt-2">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              icon={Save}
              isLoading={isSaving}
              disabled={!isValidTotal}
              onClick={handleSaveScenario}
            >
              Save This Scenario as Base
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIfPanel;
