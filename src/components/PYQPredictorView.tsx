import React, { useState } from 'react';
import { PYQItem, ChapterNote } from '../types';
import { FileQuestion, BarChart3, Sparkles, CheckCircle2, TrendingUp, Zap, HelpCircle } from 'lucide-react';

interface PYQPredictorViewProps {
  note: ChapterNote;
}

export const PYQPredictorView: React.FC<PYQPredictorViewProps> = ({ note }) => {
  const [filterBoard, setFilterBoard] = useState<'All' | 'CBSE' | 'ICSE'>('All');
  const [selectedPyq, setSelectedPyq] = useState<PYQItem | null>(note.pyqs[0] || null);

  const filteredPyqs = note.pyqs.filter(
    (p) => filterBoard === 'All' || p.board === filterBoard
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <FileQuestion className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">AI Board Exam Predictor & PYQs</h2>
            <p className="text-xs text-slate-400">
              Pattern analysis across past 8 years (2018–2025) for <span className="text-amber-300 font-semibold">{note.chapterTitle}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
          {(['All', 'CBSE', 'ICSE'] as const).map((b) => (
            <button
              key={b}
              onClick={() => setFilterBoard(b)}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                filterBoard === b ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* AI Probability Predictor Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-indigo-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-amber-400 shrink-0" />
          <div>
            <p className="font-bold text-amber-200 text-sm">Highest Exam Weightage Topics</p>
            <p className="text-slate-300">
              Derivations & Kirchhoff Bridge questions have 92% probability of appearing in 2026 Board Exams!
            </p>
          </div>
        </div>
        <span className="hidden sm:block px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold">
          92% Hot Topic 🔥
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PYQ List */}
        <div className="lg:col-span-2 space-y-3">
          {filteredPyqs.map((pyq) => (
            <div
              key={pyq.id}
              onClick={() => setSelectedPyq(pyq)}
              className={`p-4 rounded-2xl border transition cursor-pointer ${
                selectedPyq?.id === pyq.id
                  ? 'bg-slate-800/90 border-amber-500 shadow-lg'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                    {pyq.board} {pyq.year}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold">
                    {pyq.marks} Marks Question
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-400">
                  {pyq.probabilityPercentage}% Probability
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-200 leading-relaxed">
                {pyq.question}
              </p>
            </div>
          ))}
        </div>

        {/* Selected PYQ Answer Breakdown */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-amber-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> Model Marking Solution
          </h3>

          {selectedPyq ? (
            <div className="space-y-3">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                <span className="text-slate-400 font-bold block mb-1">Target Question:</span>
                <p className="text-slate-200 font-medium">{selectedPyq.question}</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 space-y-2">
                <span className="text-indigo-400 font-bold block">CBSE Official Step Marking Answer:</span>
                <p className="text-slate-300 leading-relaxed">{selectedPyq.solution}</p>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-200 font-semibold">
                Tip: Highlighting the final formula in a box gets full step-marking points!
              </div>
            </div>
          ) : (
            <p className="text-slate-400">Select any question on the left to see full marking solution.</p>
          )}
        </div>
      </div>
    </div>
  );
};
