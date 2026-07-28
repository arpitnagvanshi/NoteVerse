import React from 'react';
import {
  BookOpen,
  FileQuestion,
  Box,
  GitFork,
  Layers,
  HelpCircle,
  Scan,
  Search,
  Calendar,
  BarChart3,
  Users,
  Share2,
  Sparkles,
  Zap,
  CheckCircle,
  Clock
} from 'lucide-react';

export type TabType =
  | 'notes'
  | 'pyqs'
  | '3d'
  | 'mindmaps'
  | 'flashcards'
  | 'doubts'
  | 'scanner'
  | 'formulas'
  | 'planner'
  | 'dashboard'
  | 'portal'
  | 'collaborative';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  streakDays: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  streakDays,
}) => {
  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }>; badge?: string }[] = [
    { id: 'notes', label: 'Notes & Syllabus', icon: BookOpen, badge: 'CBSE/ICSE' },
    { id: 'pyqs', label: 'PYQ & Exam Predictor', icon: FileQuestion, badge: 'AI Predict' },
    { id: '3d', label: '3D Interactive Models', icon: Box, badge: 'WebGL' },
    { id: 'mindmaps', label: 'AI Mind Maps', icon: GitFork },
    { id: 'flashcards', label: 'Flashcards & Repetition', icon: Layers },
    { id: 'doubts', label: 'Doubt & Homework Helper', icon: HelpCircle, badge: 'Step-by-Step' },
    { id: 'scanner', label: 'Textbook Image Scanner', icon: Scan },
    { id: 'formulas', label: 'Formula & Definition Finder', icon: Search },
    { id: 'planner', label: 'Study Planner & Timetable', icon: Calendar },
    { id: 'dashboard', label: 'Performance Dashboard', icon: BarChart3 },
    { id: 'portal', label: 'Parent & Teacher Portal', icon: Users },
    { id: 'collaborative', label: 'Collaborative Study Groups', icon: Share2 },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between shrink-0 hidden md:flex">
      <div className="p-3 space-y-1">
        {/* Streak Counter */}
        <div className="mb-3 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            <div>
              <p className="font-bold text-amber-200">{streakDays} Days Streak!</p>
              <p className="text-[10px] text-amber-400/80">Keep learning every day</p>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-amber-300">🔥</span>
        </div>

        <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
          Study Modules
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`px-1.5 py-0.5 text-[9px] rounded font-semibold ${
                    isActive
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-800 text-indigo-300 border border-indigo-500/20'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-emerald-400">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>NCERT Verified</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Clock className="w-3 h-3" />
          <span>2026 Board Pattern</span>
        </div>
      </div>
    </aside>
  );
};
