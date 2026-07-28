import React, { useState } from 'react';
import { Flashcard } from '../types';
import { Layers, RotateCw, CheckCircle2, AlertCircle, Clock, Sparkles, Plus } from 'lucide-react';

interface FlashcardViewProps {
  flashcards: Flashcard[];
  onAddFlashcard: (card: Flashcard) => void;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  flashcards,
  onAddFlashcard,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completedCards, setCompletedCards] = useState<Record<string, 'Easy' | 'Medium' | 'Hard'>>({});

  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const currentCard = flashcards[currentIndex] || flashcards[0];

  const handleGradeCard = (rating: 'Easy' | 'Medium' | 'Hard') => {
    if (currentCard) {
      setCompletedCards((prev) => ({ ...prev, [currentCard.id]: rating }));
    }
    setIsFlipped(false);
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    onAddFlashcard({
      id: `flash-${Date.now()}`,
      subject: 'Physics',
      chapterId: 'custom',
      question: newQuestion,
      answer: newAnswer,
      difficultyScore: 2,
      lastRevised: new Date().toISOString().split('T')[0],
      nextRevisionDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    });

    setNewQuestion('');
    setNewAnswer('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Smart Flashcards & Spaced Repetition</h2>
            <p className="text-xs text-slate-400">
              Active recall method with SM-2 spaced revision intervals
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-md transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Custom Card</span>
        </button>
      </div>

      {/* Add New Flashcard Form Modal/Toggle */}
      {showAddForm && (
        <form onSubmit={handleAddNew} className="p-4 bg-slate-800 border border-slate-700 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-amber-300">Create Custom Flashcard</h3>
          <input
            type="text"
            placeholder="Flashcard Question / Formula..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-slate-200"
          />
          <textarea
            placeholder="Answer / Key Explanation..."
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-slate-200 h-16"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 bg-slate-700 rounded text-slate-300"
            >
              Cancel
            </button>
            <button type="submit" className="px-3 py-1 bg-amber-600 text-white rounded font-bold">
              Save Card
            </button>
          </div>
        </form>
      )}

      {/* Flashcard Player Area */}
      {currentCard ? (
        <div className="flex flex-col items-center gap-6">
          {/* Card Progress */}
          <div className="w-full flex items-center justify-between text-xs text-slate-400 max-w-xl">
            <span>
              Card {currentIndex + 1} of {flashcards.length}
            </span>
            <span className="font-semibold text-amber-400">{currentCard.subject}</span>
          </div>

          {/* Interactive 3D Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full max-w-xl min-h-[220px] bg-slate-950 border-2 border-indigo-500/40 rounded-3xl p-6 flex flex-col items-center justify-center text-center cursor-pointer shadow-2xl transition transform hover:scale-[1.01] relative"
          >
            <span className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 flex items-center gap-1">
              <RotateCw className="w-3 h-3" /> Click to {isFlipped ? 'Show Question' : 'Flip Answer'}
            </span>

            {!isFlipped ? (
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold text-indigo-400 tracking-wider">
                  QUESTION
                </span>
                <p className="text-lg font-bold text-white leading-relaxed">
                  {currentCard.question}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                  ANSWER
                </span>
                <p className="text-base font-medium text-emerald-200 leading-relaxed">
                  {currentCard.answer}
                </p>
              </div>
            )}
          </div>

          {/* Confidence Rating Buttons */}
          <div className="w-full max-w-xl flex items-center justify-center gap-3">
            <button
              onClick={() => handleGradeCard('Hard')}
              className="flex-1 py-2.5 rounded-xl bg-rose-600/20 border border-rose-500/40 hover:bg-rose-600/40 text-rose-300 font-bold text-xs transition"
            >
              Hard (Repeat in 1d)
            </button>
            <button
              onClick={() => handleGradeCard('Medium')}
              className="flex-1 py-2.5 rounded-xl bg-amber-600/20 border border-amber-500/40 hover:bg-amber-600/40 text-amber-300 font-bold text-xs transition"
            >
              Medium (Repeat in 3d)
            </button>
            <button
              onClick={() => handleGradeCard('Easy')}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/40 hover:bg-emerald-600/40 text-emerald-300 font-bold text-xs transition"
            >
              Easy (Repeat in 7d)
            </button>
          </div>
        </div>
      ) : (
        <p className="text-slate-400 text-center">No flashcards available.</p>
      )}
    </div>
  );
};
