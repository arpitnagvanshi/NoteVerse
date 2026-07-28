import React, { useState, useEffect } from 'react';
import { UserProfile, ChapterNote, Flashcard, Board, ClassLevel } from './types';
import { initialUserProfile, sampleChapters, sampleFlashcards, sampleStudyPlan, sampleWeakTopics } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { NoteView } from './components/NoteView';
import { NoteGeneratorModal } from './components/NoteGeneratorModal';
import { ThreeDVisualizer } from './components/ThreeDVisualizer';
import { MindMapView } from './components/MindMapView';
import { FlashcardView } from './components/FlashcardView';
import { PYQPredictorView } from './components/PYQPredictorView';
import { DoubtSolverView } from './components/DoubtSolverView';
import { ImageScannerView } from './components/ImageScannerView';
import { FormulaFinderView } from './components/FormulaFinderView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { PerformanceDashboardView } from './components/PerformanceDashboardView';
import { ParentTeacherPortalView } from './components/ParentTeacherPortalView';
import { CollaborativeGroupView } from './components/CollaborativeGroupView';
import { BookOpen, Sparkles, ChevronRight, CheckCircle2, Layers, Search, Zap } from 'lucide-react';

export default function App() {
  // Load initial state with localStorage fallback for offline persistence
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('noteverse_user');
      return saved ? JSON.parse(saved) : initialUserProfile;
    } catch {
      return initialUserProfile;
    }
  });

  const [chapters, setChapters] = useState<ChapterNote[]>(() => {
    try {
      const saved = localStorage.getItem('noteverse_chapters');
      return saved ? JSON.parse(saved) : sampleChapters;
    } catch {
      return sampleChapters;
    }
  });

  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    try {
      const saved = localStorage.getItem('noteverse_flashcards');
      return saved ? JSON.parse(saved) : sampleFlashcards;
    } catch {
      return sampleFlashcards;
    }
  });

  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id || 'phy-12-3');
  const [activeTab, setActiveTab] = useState<TabType>('notes');
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selected3DType, setSelected3DType] = useState<string>('circuit');

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('noteverse_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('noteverse_chapters', JSON.stringify(chapters));
    } catch (e) {
      console.error(e);
    }
  }, [chapters]);

  useEffect(() => {
    try {
      localStorage.setItem('noteverse_flashcards', JSON.stringify(flashcards));
    } catch (e) {
      console.error(e);
    }
  }, [flashcards]);

  const activeChapter = chapters.find((c) => c.id === activeChapterId) || chapters[0];

  const handleUpdateProgress = (chapterId: string, newProgress: number) => {
    setChapters((prev) =>
      prev.map((ch) =>
        ch.id === chapterId
          ? { ...ch, progress: newProgress, completed: newProgress >= 100 }
          : ch
      )
    );
  };

  const handleNoteGenerated = (newNote: ChapterNote) => {
    setChapters((prev) => [newNote, ...prev]);
    setActiveChapterId(newNote.id);
    setActiveTab('notes');
  };

  const handleAddFlashcard = (card: Flashcard) => {
    setFlashcards((prev) => [card, ...prev]);
  };

  const handleSelect3DModel = (type: string) => {
    setSelected3DType(type);
    setActiveTab('3d');
  };

  // Filter chapters by current board, class, or search query
  const filteredChapters = chapters.filter((ch) => {
    const matchesSearch =
      ch.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        user={user}
        setUser={setUser}
        onOpenNoteGenerator={() => setIsGeneratorOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main App Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          streakDays={user.streakDays}
        />

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Mobile Bottom/Top Horizontal Tab Scroller */}
          <div className="flex md:hidden items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 scrollbar-none">
            {[
              { id: 'notes', label: 'Notes' },
              { id: 'pyqs', label: 'PYQs' },
              { id: '3d', label: '3D Models' },
              { id: 'mindmaps', label: 'Mind Maps' },
              { id: 'flashcards', label: 'Flashcards' },
              { id: 'doubts', label: 'Doubt Helper' },
              { id: 'scanner', label: 'Scanner' },
              { id: 'formulas', label: 'Formulas' },
              { id: 'planner', label: 'Planner' },
              { id: 'dashboard', label: 'Analytics' },
              { id: 'portal', label: 'Portal' },
              { id: 'collaborative', label: 'Groups' },
            ].map((tb) => (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as TabType)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                  activeTab === tb.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>

          {/* Chapter Selector Strip (when on Notes, PYQs, Mindmaps tabs) */}
          {(activeTab === 'notes' || activeTab === 'pyqs' || activeTab === 'mindmaps') && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
              <div className="flex items-center gap-2 shrink-0 text-xs font-bold text-slate-400 pl-1">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Select Chapter:</span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
                {filteredChapters.map((ch) => {
                  const isActive = ch.id === activeChapterId;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setActiveChapterId(ch.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition flex items-center gap-2 ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700/80'
                      }`}
                    >
                      <span>{ch.chapterTitle}</span>
                      {ch.progress >= 100 && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      )}
                    </button>
                  );
                })}

                <button
                  onClick={() => setIsGeneratorOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-bold shrink-0 flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>+ New Chapter</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 1: Notes & Chapter View */}
          {activeTab === 'notes' && activeChapter && (
            <NoteView
              note={activeChapter}
              onUpdateProgress={handleUpdateProgress}
              onSelect3DModel={handleSelect3DModel}
              onOpenMindMap={() => setActiveTab('mindmaps')}
            />
          )}

          {/* TAB 2: PYQ & Exam Predictor */}
          {activeTab === 'pyqs' && activeChapter && (
            <PYQPredictorView note={activeChapter} />
          )}

          {/* TAB 3: Interactive 3D Models */}
          {activeTab === '3d' && (
            <ThreeDVisualizer initialType={selected3DType} />
          )}

          {/* TAB 4: AI Mind Maps */}
          {activeTab === 'mindmaps' && activeChapter && (
            <MindMapView note={activeChapter} />
          )}

          {/* TAB 5: Flashcards & Spaced Repetition */}
          {activeTab === 'flashcards' && (
            <FlashcardView
              flashcards={flashcards}
              onAddFlashcard={handleAddFlashcard}
            />
          )}

          {/* TAB 6: Doubt & Homework Helper */}
          {activeTab === 'doubts' && (
            <DoubtSolverView activeChapterTitle={activeChapter?.chapterTitle || 'General Studies'} />
          )}

          {/* TAB 7: Textbook Image Scanner */}
          {activeTab === 'scanner' && <ImageScannerView />}

          {/* TAB 8: Formula Finder */}
          {activeTab === 'formulas' && <FormulaFinderView />}

          {/* TAB 9: Study Planner & Timetable */}
          {activeTab === 'planner' && <StudyPlannerView plan={sampleStudyPlan} />}

          {/* TAB 10: Performance Dashboard */}
          {activeTab === 'dashboard' && (
            <PerformanceDashboardView user={user} weakTopics={sampleWeakTopics} />
          )}

          {/* TAB 11: Parent & Teacher Portal */}
          {activeTab === 'portal' && <ParentTeacherPortalView user={user} />}

          {/* TAB 12: Collaborative Groups */}
          {activeTab === 'collaborative' && <CollaborativeGroupView />}
        </main>
      </div>

      {/* AI Note Generator Modal */}
      <NoteGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        userBoard={user.board}
        userClass={user.classLevel}
        userCompExam={user.competitiveExam}
        userLearningStyle={user.learningStyle}
        onNoteGenerated={handleNoteGenerated}
      />
    </div>
  );
}
