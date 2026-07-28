import React, { useState } from 'react';
import { Share2, Users, MessageCircle, Plus, Sparkles, Send, CheckCircle2 } from 'lucide-react';

export const CollaborativeGroupView: React.FC = () => {
  const [groupMessages, setGroupMessages] = useState([
    { id: '1', author: 'Rohan (Class 12)', text: 'Hey guys, check out the Wheatstone Bridge balance derivation notes I shared!', time: '10:15 AM' },
    { id: '2', author: 'Ananya (JEE Aspirant)', text: 'Thanks Rohan! The step 4 substitution made it super easy to understand.', time: '10:18 AM' }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    setGroupMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), author: 'Aarav (You)', text: inputMsg, time: 'Just now' }
    ]);
    setInputMsg('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">Collaborative Notes & Study Groups</h2>
            <p className="text-xs text-slate-400">
              Share annotated notes, ask peer doubts, and prepare together in real-time study groups
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition">
          <Plus className="w-3.5 h-3.5" />
          <span>Create Study Room</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
        {/* Active Study Rooms */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-indigo-300">Active Peer Rooms</h3>
          {[
            { name: 'CBSE Class 12 Physics Toppers', members: 18, activeChapter: 'Current Electricity' },
            { name: 'JEE Main 2026 Problem Solvers', members: 42, activeChapter: 'Solutions & Kinetics' },
            { name: 'NEET Biology Diagram Practice', members: 29, activeChapter: 'Life Processes' }
          ].map((room, idx) => (
            <div key={idx} className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl space-y-1 hover:border-indigo-500 transition cursor-pointer">
              <div className="flex items-center justify-between font-bold text-white">
                <span>{room.name}</span>
                <span className="text-[10px] text-emerald-400 font-semibold">{room.members} Online</span>
              </div>
              <p className="text-[11px] text-slate-400">Discussing: {room.activeChapter}</p>
            </div>
          ))}
        </div>

        {/* Live Discussion & Note Sharing Chat */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between h-[380px]">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="font-bold text-slate-200">Room: CBSE Class 12 Physics Toppers</span>
            <span className="text-indigo-400 font-semibold text-[10px]">Collaborative Mode</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-1">
            {groupMessages.map((msg) => (
              <div key={msg.id} className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-amber-300">{msg.author}</span>
                  <span className="text-[10px] text-slate-500">{msg.time}</span>
                </div>
                <p className="text-slate-200 leading-relaxed">{msg.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="Share a formula tip or ask group..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-2 text-slate-200 focus:outline-none"
            />
            <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
