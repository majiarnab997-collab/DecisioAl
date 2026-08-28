import React, { memo, useCallback } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MatrixCell = memo(({ altId, critId, value, readOnly, onChange }) => {
  const handleChange = (e) => {
    if (readOnly || !onChange) return;
    const num = e.target.value === '' ? '' : Number(e.target.value);
    onChange(altId, critId, num);
  };

  return (
    <td className="px-3 py-2.5 text-center border-r border-slate-100 last:border-r-0">
      {readOnly ? (
        <span className="font-semibold text-slate-800 text-sm">
          {value !== '' && value !== undefined && value !== null ? Number(value).toLocaleString() : '—'}
        </span>
      ) : (
        <input
          type="number"
          value={value ?? ''}
          onChange={handleChange}
          placeholder="0"
          className="w-full text-center px-2 py-1.5 text-sm font-semibold rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
        />
      )}
    </td>
  );
});

MatrixCell.displayName = 'MatrixCell';

export const DecisionMatrix = memo(({
  alternatives = [],
  criteria = [],
  values = {},
  onChange,
  readOnly = false,
}) => {
  if (alternatives.length === 0 || criteria.length === 0) {
    return (
      <div className="text-center py-6 text-sm text-slate-400">
        Please define both alternatives and criteria to populate the decision matrix.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm max-h-[500px]">
      <table className="min-w-full divide-y divide-slate-200 text-left text-xs bg-white">
        <thead className="bg-slate-50 font-semibold text-slate-700 sticky top-0 z-10 shadow-sm">
          <tr>
            <th className="px-4 py-3.5 min-w-[200px] border-r border-slate-200 bg-slate-50">
              Criteria / Alternatives
            </th>
            {alternatives.map((alt) => (
              <th
                key={alt.id}
                className="px-4 py-3.5 text-center min-w-[140px] font-bold text-slate-900 border-r border-slate-100 last:border-r-0 bg-slate-50"
              >
                <div className="truncate">{alt.name || `Alternative ${alt.id}`}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {criteria.map((c) => (
            <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
              {/* Criterion Meta Row Header */}
              <td className="px-4 py-3 border-r border-slate-200 bg-slate-50/40">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{c.name}</span>
                    {c.description && (
                      <p className="text-[11px] text-slate-500 line-clamp-1">{c.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                      {c.weight}%
                    </span>
                    {c.direction === 'lower' ? (
                      <ArrowDownRight className="w-3.5 h-3.5 text-amber-600" title="Lower is better" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" title="Higher is better" />
                    )}
                  </div>
                </div>
              </td>

              {/* Alternative Values Cells */}
              {alternatives.map((alt) => {
                let cellVal = '';
                if (values && values[alt.id] !== undefined && values[alt.id][c.id] !== undefined) {
                  cellVal = values[alt.id][c.id];
                } else if (alt.values) {
                  if (alt.values instanceof Map) {
                    cellVal = alt.values.get(c.id) ?? '';
                  } else {
                    cellVal = alt.values[c.id] ?? '';
                  }
                }

                return (
                  <MatrixCell
                    key={`${alt.id}-${c.id}`}
                    altId={alt.id}
                    critId={c.id}
                    value={cellVal}
                    readOnly={readOnly}
                    onChange={onChange}
                  />
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

DecisionMatrix.displayName = 'DecisionMatrix';

export default DecisionMatrix;
