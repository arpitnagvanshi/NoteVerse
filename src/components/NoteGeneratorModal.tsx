import React, { useState } from 'react';
import { Board, ClassLevel, LearningStyle, Subject, CompetitiveExam, ChapterNote } from '../types';
import { Sparkles, BookOpen, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface NoteGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  userBoard: Board;
  userClass: ClassLevel;
  userCompExam: CompetitiveExam;
  userLearningStyle: LearningStyle;
  onNoteGenerated: (newNote: ChapterNote) => void;
}

export const NoteGeneratorModal: React.FC<NoteGeneratorModalProps> = ({
  isOpen,
  onClose,
  userBoard,
  userClass,
  userCompExam,
  userLearningStyle,
  onNoteGenerated,
}) => {
  const [subject, setSubject] = useState<Subject>('Physics');
  const [chapterTitle, setChapterTitle] = useState('');
  const [board, setBoard] = useState<Board>(userBoard);
  const [classLevel, setClassLevel] = useState<ClassLevel>(userClass);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(userLearningStyle);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterTitle.trim()) {
      setError('Please enter a chapter name.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          chapterTitle,
          board,
          classLevel,
          learningStyle,
          competitiveExam: userCompExam,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || json.details || 'Failed to generate notes');
      }

      onNoteGenerated(json.data);
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Error communicating with AI engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden text-slate-100">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-white">AI One-Tap Note Generator</h2>
              <p className="text-xs text-slate-400">Generates exam-oriented notes with formulas & PYQs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="text-slate-400 hover:text-white text-sm p-1"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4 mt-4 text-xs">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as Subject)}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[
                'Physics',
                'Chemistry',
                'Biology',
                'Mathematics',
                'Science',
                'Social Science',
                'Computer Science',
                'English Literature',
              ].map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">
              Chapter Name or Topic
            </label>
            <input
              type="text"
              placeholder="e.g. Chemical Kinetics, Electromagnetic Induction, Trigonometry..."
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-xl p-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Board</label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value as Board)}
                className="w-full bg-slate-800 border border-slate-700/80 rounded-xl p-2.5 text-slate-200"
              >
                {['CBSE', 'ICSE', 'State Board'].map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Class Level</label>
              <select
                value={classLevel}
                onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
                className="w-full bg-slate-800 border border-slate-700/80 rounded-xl p-2.5 text-slate-200"
              >
                {[
                  'Class 6',
                  'Class 7',
                  'Class 8',
                  'Class 9',
                  'Class 10',
                  'Class 11',
                  'Class 12',
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Learning Style</label>
            <select
              value={learningStyle}
              onChange={(e) => setLearningStyle(e.target.value as LearningStyle)}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-xl p-2.5 text-slate-200"
            >
              {[
                'Hinglish Mix',
                'Detailed Notes',
                'Short Revision',
                'Handwritten Style',
                'Visual & Diagrams',
              ].map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition transform active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating AI Notes...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Complete Notes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
