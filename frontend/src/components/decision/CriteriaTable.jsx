import React from 'react';
import { ArrowUpRight, ArrowDownRight, Scale } from 'lucide-react';
import { Badge } from '../common/Card';

export const CriteriaTable = ({ criteria = [], showWeights = true }) => {
  if (!criteria || criteria.length === 0) {
    return <p className="text-xs text-slate-400">No criteria specified.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
        <thead className="bg-slate-50 font-semibold text-slate-700">
          <tr>
            <th className="px-4 py-3">Criterion</th>
            <th className="px-4 py-3">Description</th>
            <th className="px-4 py-3">Direction</th>
            {showWeights && <th className="px-4 py-3 text-right">Importance Weight</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {criteria.map((c) => (
            <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
              <td className="px-4 py-2.5 font-medium text-slate-900">{c.name}</td>
              <td className="px-4 py-2.5 text-slate-500 max-w-xs truncate">{c.description || '—'}</td>
              <td className="px-4 py-2.5">
                {c.direction === 'lower' ? (
                  <Badge variant="warning" size="sm" className="gap-1">
                    <ArrowDownRight className="w-3 h-3 text-amber-600" /> Lower is Better
                  </Badge>
                ) : (
                  <Badge variant="success" size="sm" className="gap-1">
                    <ArrowUpRight className="w-3 h-3 text-emerald-600" /> Higher is Better
                  </Badge>
                )}
              </td>
              {showWeights && (
                <td className="px-4 py-2.5 text-right font-bold text-indigo-600">
                  {c.weight}%
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CriteriaTable;
