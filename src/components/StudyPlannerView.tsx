import React, { useState } from 'react';
import { StudyPlanDay } from '../types';
import { Calendar, CheckCircle2, Clock, Plus, Sparkles, Target, Zap } from 'lucide-react';

interface StudyPlannerViewProps {
  plan: StudyPlanDay[];
}

export const StudyPlannerView: React.FC<StudyPlannerViewProps> = ({ plan }) => {
  const [days, setDays] = useState<StudyPlanDay[]>(plan);

  const toggleTask = (dayIdx: number, taskId: string) => {
    setDays((prev) =>
      prev.map((d, dI) => {
        if (dI !== dayIdx) return d;
        return {
          ...d,
          tasks: d.tasks.map((t) =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
          ),
        };
      })
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">AI Personal Study Planner</h2>
            <p className="text-xs text-slate-400">
              Personalized daily study timetable customized according to Board exam dates
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1.5 rounded-xl text-xs text-indigo-300 font-bold">
          <Target className="w-4 h-4 text-indigo-400" />
          <span>CBSE Board Exam: 180 Days Left</span>
        </div>
      </div>

      {/* Days Timeline */}
      <div className="space-y-6">
        {days.map((dayItem, dIdx) => (
          <div key={dIdx} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-extrabold text-sm text-indigo-300 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-400" /> {dayItem.day} ({dayItem.date})
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {dayItem.tasks.filter((t) => t.completed).length} / {dayItem.tasks.length} Completed
              </span>
            </div>

            <div className="space-y-2">
              {dayItem.tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(dIdx, task.id)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                    task.completed
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-slate-300'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs">
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        task.completed ? 'text-emerald-400 fill-emerald-500/20' : 'text-slate-600'
                      }`}
                    />
                    <div>
                      <p className={`font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                        {task.chapterTitle}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-indigo-300 font-bold">
                          {task.subject}
                        </span>
                        <span>• {task.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-400 font-mono font-semibold shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{task.durationMinutes} min</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
