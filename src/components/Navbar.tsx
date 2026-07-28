import React, { useState } from 'react';
import { UserProfile, Board, ClassLevel, CompetitiveExam } from '../types';
import {
  BookOpen,
  Sparkles,
  Wifi,
  WifiOff,
  UserCheck,
  Search,
  CheckCircle2,
  Sliders,
  Bell,
  Globe,
  Zap,
  GraduationCap
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  onOpenNoteGenerator: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  setUser,
  onOpenNoteGenerator,
  searchQuery,
  setSearchQuery,
}) => {
  const [showSettings, setShowSettings] = useState(false);

  const boards: Board[] = ['CBSE', 'ICSE', 'State Board'];
  const classLevels: ClassLevel[] = [
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
  ];
  const competitiveExams: CompetitiveExam[] = [
    'None',
    'JEE Main/Adv',
    'NEET',
    'CUET',
    'Olympiad',
    'NDA',
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-indigo-300 via-white to-purple-300 bg-clip-text text-transparent">
                NoteVerse
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">
                AI 3.6
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Exam-Oriented AI Teacher & Notes Engine
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xs sm:max-w-md relative hidden md:block">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search formulas, chapters, definitions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700/80 text-xs text-slate-200 placeholder-slate-400 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        {/* Quick Config Badges */}
        <div className="flex items-center gap-2">
          {/* Board & Class Selector Pill */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/70 rounded-lg px-2.5 py-1 text-xs text-slate-300">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={user.board}
              onChange={(e) =>
                setUser((prev) => ({ ...prev, board: e.target.value as Board }))
              }
              className="bg-transparent text-slate-200 font-medium border-none focus:outline-none cursor-pointer"
            >
              {boards.map((b) => (
                <option key={b} value={b} className="bg-slate-900 text-slate-200">
                  {b}
                </option>
              ))}
            </select>
            <span className="text-slate-600">|</span>
            <select
              value={user.classLevel}
              onChange={(e) =>
                setUser((prev) => ({
                  ...prev,
                  classLevel: e.target.value as ClassLevel,
                }))
              }
              className="bg-transparent text-slate-200 font-medium border-none focus:outline-none cursor-pointer"
            >
              {classLevels.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-slate-200">
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Competitive Exam Indicator */}
          {user.competitiveExam !== 'None' && (
            <div className="hidden xl:flex items-center gap-1 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-medium">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>{user.competitiveExam} Mode</span>
            </div>
          )}

          {/* Offline Sync Status Badge */}
          <button
            onClick={() =>
              setUser((prev) => ({
                ...prev,
                offlineSyncEnabled: !prev.offlineSyncEnabled,
              }))
            }
            title={
              user.offlineSyncEnabled
                ? 'Offline Sync Active: Notes stored locally'
                : 'Click to enable offline sync'
            }
            className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition ${
              user.offlineSyncEnabled
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                : 'bg-slate-800 border border-slate-700 text-slate-400'
            }`}
          >
            {user.offlineSyncEnabled ? (
              <Wifi className="w-3 h-3 text-emerald-400" />
            ) : (
              <WifiOff className="w-3 h-3 text-slate-400" />
            )}
            <span className="hidden sm:inline">
              {user.offlineSyncEnabled ? 'Offline Ready' : 'Online'}
            </span>
          </button>

          {/* AI Note Generator Trigger Button */}
          <button
            onClick={onOpenNoteGenerator}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Notes</span>
          </button>

          {/* Settings / Profile Dropdown Toggle */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition"
            title="User Profile & Preferences"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Settings Modal Popover */}
      {showSettings && (
        <div className="absolute right-4 top-16 w-80 bg-slate-900 border border-slate-700/90 rounded-xl shadow-2xl p-4 text-slate-200 z-50">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-indigo-400" />
              <span className="font-semibold text-sm">Profile & Target Settings</span>
            </div>
            <button
              onClick={() => setShowSettings(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3 mt-3 text-xs">
            <div>
              <label className="text-slate-400 font-medium block mb-1">Student Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser((p) => ({ ...p, name: e.target.value }))}
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 font-medium block mb-1">Board</label>
                <select
                  value={user.board}
                  onChange={(e) => setUser((p) => ({ ...p, board: e.target.value as Board }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
                >
                  {boards.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-slate-400 font-medium block mb-1">Class</label>
                <select
                  value={user.classLevel}
                  onChange={(e) =>
                    setUser((p) => ({ ...p, classLevel: e.target.value as ClassLevel }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
                >
                  {classLevels.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-400 font-medium block mb-1">Competitive Exam Target</label>
              <select
                value={user.competitiveExam}
                onChange={(e) =>
                  setUser((p) => ({ ...p, competitiveExam: e.target.value as CompetitiveExam }))
                }
                className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
              >
                {competitiveExams.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-slate-400 font-medium block mb-1">Language Preference</label>
              <select
                value={user.language}
                onChange={(e) =>
                  setUser((p) => ({ ...p, language: e.target.value as any }))
                }
                className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
              >
                <option value="Hinglish">Hinglish (Hindi + English Mix)</option>
                <option value="English">Pure English</option>
                <option value="Hindi">Hindi (Shuddh)</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 font-medium block mb-1">Portal Mode</label>
              <div className="flex rounded-lg bg-slate-800 p-1 border border-slate-700">
                {(['Student', 'Teacher', 'Parent'] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => setUser((p) => ({ ...p, portalRole: role }))}
                    className={`flex-1 py-1 rounded text-[11px] font-medium transition ${
                      user.portalRole === role
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
