import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export const ScoreChart = ({ data = [], height = 300 }) => {
  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-slate-400 text-sm">No scoring data available.</div>;
  }

  // Format data for Recharts
  const chartData = data.map((item) => ({
    name: item.alternativeName || item.name,
    score: item.overallScore !== undefined ? item.overallScore : item.score,
    rank: item.rank,
    differenceFromTop: item.differenceFromTop,
  }));

  const maxScore = Math.max(...chartData.map((d) => d.score), 100);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-xl shadow-lg text-xs">
          <p className="font-bold text-slate-900">{d.name}</p>
          <p className="text-indigo-600 font-semibold mt-1">
            Score: <span className="text-base">{d.score}</span> / 100
          </p>
          <p className="text-slate-500 mt-0.5">Rank: #{d.rank}</p>
          {d.differenceFromTop > 0 && (
            <p className="text-rose-500 font-medium mt-0.5">
              -{d.differenceFromTop} pts behind #1
            </p>
          )}
          {d.rank === 1 && (
            <p className="text-emerald-600 font-bold mt-0.5">🏆 Top Ranked Leader</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 25 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={false}
            interval={0}
            angle={-15}
            textAnchor="end"
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={54}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.rank === 1 ? '#4f46e5' : '#94a3b8'}
                className="transition-colors hover:opacity-90"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;
