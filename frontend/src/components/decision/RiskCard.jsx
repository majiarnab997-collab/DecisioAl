import React from 'react';
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { Badge } from '../common/Card';

export const RiskCard = ({ risk }) => {
  const { name, severity = 'Low', explanation, criterion, alternativeName } = risk;

  let bg = 'bg-slate-50 border-slate-200';
  let badgeVariant = 'default';
  let Icon = Info;

  if (severity === 'Critical') {
    bg = 'bg-rose-50/70 border-rose-200';
    badgeVariant = 'danger';
    Icon = ShieldAlert;
  } else if (severity === 'High') {
    bg = 'bg-orange-50/70 border-orange-200';
    badgeVariant = 'danger';
    Icon = AlertCircle;
  } else if (severity === 'Medium') {
    bg = 'bg-amber-50/70 border-amber-200';
    badgeVariant = 'warning';
    Icon = AlertTriangle;
  }

  return (
    <div className={`p-4 rounded-xl border ${bg} transition-all`}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 flex-shrink-0 ${severity === 'Critical' || severity === 'High' ? 'text-rose-600' : severity === 'Medium' ? 'text-amber-600' : 'text-slate-500'}`} />
          <h4 className="font-bold text-slate-900 text-sm">{name}</h4>
        </div>
        <Badge variant={badgeVariant} size="sm">
          {severity} Risk
        </Badge>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mb-3">{explanation}</p>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
        {criterion && (
          <span className="bg-white/80 px-2 py-0.5 rounded border border-slate-200/80 font-medium">
            Factor: <strong className="text-slate-700">{criterion}</strong>
          </span>
        )}
        {alternativeName && (
          <span className="bg-white/80 px-2 py-0.5 rounded border border-slate-200/80 font-medium">
            Target: <strong className="text-slate-700">{alternativeName}</strong>
          </span>
        )}
      </div>
    </div>
  );
};

export const RiskMatrix = ({ risks = [] }) => {
  if (!risks || risks.length === 0) {
    return (
      <div className="text-center py-6 text-sm text-emerald-600 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-center gap-2">
        <span>✓ No critical risks or acute vulnerabilities detected in current model.</span>
      </div>
    );
  }

  const criticalCount = risks.filter((r) => r.severity === 'Critical').length;
  const highCount = risks.filter((r) => r.severity === 'High').length;
  const mediumCount = risks.filter((r) => r.severity === 'Medium').length;
  const lowCount = risks.filter((r) => r.severity === 'Low').length;

  return (
    <div className="space-y-4">
      {/* Risk Summary Badges */}
      <div className="flex flex-wrap items-center gap-2">
        {criticalCount > 0 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
            <ShieldAlert className="w-3.5 h-3.5" /> {criticalCount} Critical
          </span>
        )}
        {highCount > 0 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-orange-100 text-orange-800 border border-orange-200">
            <AlertCircle className="w-3.5 h-3.5" /> {highCount} High
          </span>
        )}
        {mediumCount > 0 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5" /> {mediumCount} Medium
          </span>
        )}
        {lowCount > 0 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            <Info className="w-3.5 h-3.5" /> {lowCount} Low
          </span>
        )}
      </div>

      {/* Grid of Risk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {risks.map((risk, index) => (
          <RiskCard key={index} risk={risk} />
        ))}
      </div>
    </div>
  );
};

export default { RiskCard, RiskMatrix };
