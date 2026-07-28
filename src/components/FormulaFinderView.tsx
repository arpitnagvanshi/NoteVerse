import React, { useState } from 'react';
import { Search, BookOpen, Filter, Zap, CheckCircle2 } from 'lucide-react';

export const FormulaFinderView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'All' | 'Physics' | 'Chemistry' | 'Mathematics'>('All');

  const formulasIndex = [
    {
      name: 'Ohm\'s Law',
      expression: 'V = I * R',
      subject: 'Physics',
      chapter: 'Current Electricity',
      explanation: 'Potential difference across conductor is proportional to current at constant temperature.',
      siUnit: 'Volt (V)',
    },
    {
      name: 'Drift Velocity',
      expression: 'v_d = (e * E * \\tau) / m',
      subject: 'Physics',
      chapter: 'Current Electricity',
      explanation: 'Average velocity gained by free electrons under electric field.',
      siUnit: 'm/s',
    },
    {
      name: 'Henry\'s Law',
      expression: 'p = K_H * x',
      subject: 'Chemistry',
      chapter: 'Solutions',
      explanation: 'Gas solubility in liquid is proportional to partial pressure above liquid.',
      siUnit: 'Atmosphere / Bar',
    },
    {
      name: 'Osmotic Pressure',
      expression: '\\Pi = C * R * T',
      subject: 'Chemistry',
      chapter: 'Solutions',
      explanation: 'Pressure needed to prevent solvent flow across semipermeable membrane.',
      siUnit: 'Pascal / atm',
    },
    {
      name: 'Quadratic Roots Formula',
      expression: 'x = (-b \\pm \\sqrt{b^2 - 4ac}) / (2a)',
      subject: 'Mathematics',
      chapter: 'Quadratic Equations',
      explanation: 'Provides solutions for standard quadratic polynomial ax² + bx + c = 0.',
      siUnit: 'Dimensionless',
    },
    {
      name: 'De Broglie Wavelength',
      expression: '\\lambda = h / p = h / (m * v)',
      subject: 'Physics',
      chapter: 'Dual Nature of Matter',
      explanation: 'Connects wave nature wavelength to particle momentum.',
      siUnit: 'Meter (m) / Angstrom',
    },
  ];

  const filtered = formulasIndex.filter((item) => {
    const matchesSub = subjectFilter === 'All' || item.subject === subjectFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.expression.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSub && matchesSearch;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Formula & Definition Finder</h2>
            <p className="text-xs text-slate-400">
              Instant formula reference index across Physics, Chemistry & Math
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
          {(['All', 'Physics', 'Chemistry', 'Mathematics'] as const).map((sub) => (
            <button
              key={sub}
              onClick={() => setSubjectFilter(sub)}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                subjectFilter === sub ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by formula name, symbol, or chapter..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Formulas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item, index) => (
          <div key={index} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-indigo-300">{item.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {item.subject} • {item.chapter}
              </span>
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center font-mono font-bold text-base text-amber-300">
              ${item.expression}$
            </div>

            <p className="text-xs text-slate-300">{item.explanation}</p>

            <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span>SI Unit: <strong className="text-emerald-400">{item.siUnit}</strong></span>
              <span className="text-indigo-400 font-semibold">Verified NCERT</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
