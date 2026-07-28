import React from 'react';
import { UserProfile, WeakTopic } from '../types';
import { BarChart3, Clock, Zap, Target, AlertTriangle, ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';

interface PerformanceDashboardViewProps {
  user: UserProfile;
  weakTopics: WeakTopic[];
}

export const PerformanceDashboardView: React.FC<PerformanceDashboardViewProps> = ({
  user,
  weakTopics,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Student Performance Analytics</h2>
            <p className="text-xs text-slate-400">
              Study time tracking, chapter completion, quiz accuracy & weak spot identification
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Daily Streak</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-amber-400">{user.streakDays} Days</p>
          <span className="text-[10px] text-emerald-400 font-semibold">Active learner 🔥</span>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Study Time Today</span>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-extrabold text-indigo-300">{user.studyTimeTodayMinutes} Mins</p>
          <span className="text-[10px] text-slate-400">Target: 120 Mins</span>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Weekly Progress</span>
            <Target className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-extrabold text-purple-300">{user.weeklyProgressHours} hrs</p>
          <span className="text-[10px] text-purple-400 font-semibold">
            {Math.round((user.weeklyProgressHours / user.weeklyGoalHours) * 100)}% of Goal
          </span>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Overall Accuracy</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-300">84%</p>
          <span className="text-[10px] text-emerald-400 font-semibold">+6% this week</span>
        </div>
      </div>

      {/* Weak Topics Analysis */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h3 className="font-extrabold text-sm text-rose-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" /> Adaptive AI Weak Topic Radar
        </h3>

        <div className="space-y-3 text-xs">
          {weakTopics.map((item, index) => (
            <div key={index} className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200">{item.topic}</span>
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                  {item.accuracy}% Accuracy
                </span>
              </div>

              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full"
                  style={{ width: `${item.accuracy}%` }}
                />
              </div>

              <p className="text-slate-400 flex items-center gap-1 text-[11px]">
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI Recommendation: {item.recommendedAction}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
