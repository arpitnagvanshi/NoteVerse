import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Users, CheckCircle2, BookOpen, AlertCircle, Send, MessageSquare, Award } from 'lucide-react';

interface ParentTeacherPortalProps {
  user: UserProfile;
}

export const ParentTeacherPortalView: React.FC<ParentTeacherPortalProps> = ({ user }) => {
  const [assignedChapter, setAssignedChapter] = useState('');
  const [teacherNotes, setTeacherNotes] = useState('');
  const [feedbackList, setFeedbackList] = useState([
    { author: 'Teacher (Sharma Sir)', text: 'Excellent progress on Current Electricity derivations! Practice numericals more.', date: 'Yesterday' },
    { author: 'Parent (Rajesh Sharma)', text: 'Aarav completed 2 hours study session today.', date: 'Today' }
  ]);

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherNotes.trim()) return;

    setFeedbackList((prev) => [
      ...prev,
      { author: `${user.portalRole} (${user.name})`, text: teacherNotes, date: 'Just now' }
    ]);
    setTeacherNotes('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Parent & Teacher Monitoring Portal</h2>
            <p className="text-xs text-slate-400">
              Track student syllabus progress, assign target chapters, and view activity reports
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        {/* Student Snapshot */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-sm text-indigo-300">Student Progress Snapshot</h3>

          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Student:</span>
              <span className="text-amber-300 font-bold">{user.name}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Target Board & Class:</span>
              <span className="text-slate-200">{user.board} • {user.classLevel}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Weekly Goal Progress:</span>
              <span className="text-emerald-400 font-bold">{user.weeklyProgressHours} / {user.weeklyGoalHours} Hours</span>
            </div>
          </div>

          <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-200 space-y-1">
            <span className="font-bold block">Assigned Chapter Homework:</span>
            <p>Current Electricity: Kirchhoff Laws Derivation & 10 Solved Numericals (Due: Fri)</p>
          </div>
        </div>

        {/* Teacher Feedback / Notes Input */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" /> Teacher & Parent Remarks
          </h3>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {feedbackList.map((item, index) => (
              <div key={index} className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300">{item.author}</span>
                  <span className="text-[10px] text-slate-500">{item.date}</span>
                </div>
                <p className="text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendFeedback} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="Leave remark or homework instruction..."
              value={teacherNotes}
              onChange={(e) => setTeacherNotes(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-2 text-slate-200 focus:outline-none"
            />
            <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
