import React, { useState } from 'react';
import { ChapterNote, LearningStyle } from '../types';
import { VoiceTeacherPlayer } from './VoiceTeacherPlayer';
import {
  BookOpen,
  CheckCircle2,
  Sparkles,
  Download,
  Share2,
  Bookmark,
  FileCheck2,
  Zap,
  HelpCircle,
  BarChart3,
  ListTree,
  ChevronRight,
  ShieldCheck,
  Eye,
  Edit3,
  Layers
} from 'lucide-react';

interface NoteViewProps {
  note: ChapterNote;
  onUpdateProgress: (chapterId: string, newProgress: number) => void;
  onSelect3DModel: (type: string) => void;
  onOpenMindMap: () => void;
}

export const NoteView: React.FC<NoteViewProps> = ({
  note,
  onUpdateProgress,
  onSelect3DModel,
  onOpenMindMap,
}) => {
  const [activeLearningStyle, setActiveLearningStyle] = useState<LearningStyle>(note.learningStyle);
  const [activeTab, setActiveTab] = useState<'explanation' | 'formulas' | 'derivations' | 'numericals' | 'comparisons' | 'pyqs'>('explanation');
  const [bookmarked, setBookmarked] = useState(false);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [showMcqExplanations, setShowMcqExplanations] = useState<Record<string, boolean>>({});

  const learningStyles: LearningStyle[] = [
    'Hinglish Mix',
    'Detailed Notes',
    'Short Revision',
    'Handwritten Style',
    'Visual & Diagrams'
  ];

  const handleMcqSelect = (mcqId: string, optionIndex: number) => {
    setMcqAnswers((prev) => ({ ...prev, [mcqId]: optionIndex }));
    setShowMcqExplanations((prev) => ({ ...prev, [mcqId]: true }));
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Chapter Banner & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                {note.board} • {note.classLevel}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
                {note.subject}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                Chapter {note.chapterNumber}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-2 rounded-xl border transition ${
                  bookmarked
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                }`}
                title="Bookmark Notes"
              >
                <Bookmark className="w-4 h-4 fill-current" />
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export PDF</span>
              </button>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {note.chapterTitle}
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
            {note.summary}
          </p>

          {/* Progress & One-Tap Syllabus Completion */}
          <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1 w-full max-w-md">
              <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1.5">
                <span>One-Tap Syllabus Mastery</span>
                <span className="text-indigo-400 font-bold">{note.progress}% Completed</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${note.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onUpdateProgress(note.id, note.progress >= 100 ? 0 : 100)
                }
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-md ${
                  note.progress >= 100
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{note.progress >= 100 ? 'Completed ✅' : 'Mark as Complete'}</span>
              </button>

              {note.model3DType && (
                <button
                  onClick={() => onSelect3DModel(note.model3DType!)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-bold transition"
                >
                  <Eye className="w-3.5 h-3.5 text-purple-400" />
                  <span>Interactive 3D Model</span>
                </button>
              )}
            </div>
          </div>

          {/* Citations & Source Verification */}
          {note.citations && note.citations.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-slate-300">Verified Textbook Sources:</span>
              {note.citations.map((c, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {c.sourceName} ({c.edition})
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Voice Teacher Audio Player */}
      <VoiceTeacherPlayer
        chapterTitle={note.chapterTitle}
        textToRead={note.sections.map((s) => s.content).join(' ')}
        language="Hinglish"
      />

      {/* Learning Style Switcher */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold pl-1">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Learning Style Mode:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {learningStyles.map((style) => (
            <button
              key={style}
              onClick={() => setActiveLearningStyle(style)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                activeLearningStyle === style
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/80'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Content Tabs (Explanation, Formulas, Derivations, Numericals, Comparisons, PYQs) */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'explanation', label: 'Explanations & Notes', count: note.sections.length },
          { id: 'formulas', label: 'Key Formulas', count: note.formulas.length },
          { id: 'derivations', label: 'Step Derivations', count: note.derivations.length },
          { id: 'numericals', label: 'Solved Numericals', count: note.numericals.length },
          { id: 'comparisons', label: 'Topic Comparisons', count: note.comparisons.length },
          { id: 'pyqs', label: 'MCQs & PYQs', count: note.mcqs.length + note.pyqs.length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition flex items-center gap-2 shrink-0 border-b-2 ${
              activeTab === tab.id
                ? 'border-indigo-500 text-indigo-400 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-400 border border-slate-700">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* TAB CONTENT: Explanations */}
      {activeTab === 'explanation' && (
        <div className="space-y-6">
          {note.sections.map((sec, index) => (
            <div
              key={sec.id}
              className={`bg-slate-900 border rounded-2xl p-6 shadow-xl transition ${
                activeLearningStyle === 'Handwritten Style'
                  ? 'border-amber-500/30 font-serif'
                  : 'border-slate-800'
              }`}
            >
              <h2 className="text-lg font-bold text-indigo-300 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                {sec.title}
              </h2>

              <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-normal space-y-2">
                {sec.content}
              </div>

              {/* Key Takeaways */}
              {sec.keyPoints && sec.keyPoints.length > 0 && (
                <div className="mt-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Exam High-Yield Points
                  </span>
                  <ul className="space-y-1.5 pl-2 text-xs text-slate-300">
                    {sec.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: Key Formulas */}
      {activeTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {note.formulas.map((form) => (
            <div key={form.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-indigo-300">{form.name}</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {form.level} Level
                </span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center font-mono text-base font-bold text-amber-300">
                ${form.expression}$
              </div>

              <p className="text-xs text-slate-300">{form.explanation}</p>

              {form.variables && form.variables.length > 0 && (
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <span className="font-semibold text-slate-300">Variables Breakdown:</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {form.variables.map((v, idx) => (
                      <div key={idx} className="flex items-center gap-1 bg-slate-800/60 p-1.5 rounded">
                        <span className="font-bold text-indigo-400">{v.symbol}</span>
                        <span>: {v.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: Derivations */}
      {activeTab === 'derivations' && (
        <div className="space-y-6">
          {note.derivations.map((der, dIdx) => (
            <div key={dIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">{der.title}</h3>
                <p className="text-xs text-slate-400">{der.objective}</p>
              </div>

              <div className="space-y-3">
                {der.steps.map((st) => (
                  <div key={st.stepNumber} className="flex items-start gap-3 bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {st.stepNumber}
                    </span>
                    <div className="space-y-1 text-xs">
                      <p className="text-slate-200">{st.description}</p>
                      <div className="p-2 bg-slate-950 rounded border border-slate-800 font-mono text-indigo-300 font-semibold">
                        ${st.mathExpression}$
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-200">
                <span className="font-bold block mb-1">Final Formula Derived:</span>
                <span className="font-mono font-bold text-sm text-emerald-300">${der.finalResult}$</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: Solved Numericals */}
      {activeTab === 'numericals' && (
        <div className="space-y-4">
          {note.numericals.map((num) => (
            <div key={num.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {num.difficulty} Problem
                </span>
                <span className="text-xs text-indigo-400 font-mono font-semibold">
                  Formula: {num.formulaUsed}
                </span>
              </div>

              <p className="text-xs font-semibold text-white leading-relaxed">{num.question}</p>

              <div className="p-3 bg-slate-800/60 rounded-xl space-y-2 text-xs">
                <span className="text-slate-400 font-bold block">Given Data:</span>
                <div className="flex flex-wrap gap-2">
                  {num.givenData.map((g, gIdx) => (
                    <span key={gIdx} className="px-2 py-1 bg-slate-900 rounded border border-slate-700 text-amber-300 font-mono">
                      {g}
                    </span>
                  ))}
                </div>

                <span className="text-slate-400 font-bold block pt-2">Step-by-Step Solution:</span>
                <ol className="space-y-1 list-decimal pl-4 text-slate-300">
                  {num.stepByStepSolution.map((s, sIdx) => (
                    <li key={sIdx}>{s}</li>
                  ))}
                </ol>

                <div className="mt-3 p-2 bg-indigo-500/20 border border-indigo-500/40 rounded text-indigo-200 font-bold font-mono text-center">
                  Answer: {num.finalAnswer}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: Topic Comparisons */}
      {activeTab === 'comparisons' && (
        <div className="space-y-6">
          {note.comparisons.map((comp, cIdx) => (
            <div key={cIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white text-center">
                Comparison: <span className="text-indigo-300">{comp.topicA}</span> vs <span className="text-purple-300">{comp.topicB}</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-800/60 text-slate-300">
                      <th className="p-3">Feature / Basis</th>
                      <th className="p-3 text-indigo-300">{comp.topicA}</th>
                      <th className="p-3 text-purple-300">{comp.topicB}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comp.comparisonPoints.map((pt, pIdx) => (
                      <tr key={pIdx} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                        <td className="p-3 font-semibold text-amber-400">{pt.feature}</td>
                        <td className="p-3 text-slate-300">{pt.valA}</td>
                        <td className="p-3 text-slate-300">{pt.valB}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: MCQs & PYQs */}
      {activeTab === 'pyqs' && (
        <div className="space-y-6">
          {/* MCQs Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-400" /> Exam-Oriented MCQs
            </h3>

            {note.mcqs.map((mcq) => {
              const selectedOpt = mcqAnswers[mcq.id];
              const showExp = showMcqExplanations[mcq.id];

              return (
                <div key={mcq.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">{mcq.question}</span>
                    {mcq.pyqTag && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {mcq.pyqTag}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mcq.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === mcq.correctAnswer;
                      const isSelected = selectedOpt === oIdx;

                      let btnStyle = 'bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-750';
                      if (showExp) {
                        if (isCorrect) btnStyle = 'bg-emerald-600/30 border-emerald-500 text-emerald-200 font-bold';
                        else if (isSelected && !isCorrect) btnStyle = 'bg-rose-600/30 border-rose-500 text-rose-200';
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleMcqSelect(mcq.id, oIdx)}
                          className={`p-3 rounded-xl border text-xs text-left transition ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {showExp && (
                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 space-y-1">
                      <span className="font-bold text-emerald-400 block">Explanation:</span>
                      <p>{mcq.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* PYQs Section */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" /> Solved Board PYQs
            </h3>

            {note.pyqs.map((pyq) => (
              <div key={pyq.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded font-bold">
                      {pyq.board} {pyq.year} • {pyq.marks} Marks
                    </span>
                    <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded font-bold">
                      {pyq.frequency} Frequency
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-400">
                    Probable 2026: {pyq.probabilityPercentage}%
                  </span>
                </div>

                <p className="text-xs font-semibold text-white">{pyq.question}</p>

                <div className="p-3 bg-slate-800/60 rounded-xl text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-indigo-300 block">Model Marking Solution:</span>
                  <p className="leading-relaxed">{pyq.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
