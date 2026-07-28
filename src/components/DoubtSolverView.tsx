import React, { useState } from 'react';
import { DoubtMessage } from '../types';
import { HelpCircle, Send, Image, Mic, Sparkles, Loader2, Bot, User, CheckCircle2 } from 'lucide-react';

interface DoubtSolverViewProps {
  activeChapterTitle: string;
}

export const DoubtSolverView: React.FC<DoubtSolverViewProps> = ({ activeChapterTitle }) => {
  const [inputQuery, setInputQuery] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<DoubtMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Namaste! I am your AI Homework & Assignment Helper. Ask me any doubt from ${activeChapterTitle} or upload an image of your textbook question. I will solve it step-by-step with complete concept explanations!`,
      timestamp: 'Just now',
    },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() && !selectedImage) return;

    const userMsg: DoubtMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: inputQuery || 'Analyze this problem image and solve step by step.',
      imageUri: selectedImage || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    const sentImg = selectedImage;
    setSelectedImage(null);
    setLoading(true);

    try {
      const res = await fetch('/api/solve-doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: userMsg.text,
          imageBase64: sentImg,
          subject: 'Physics/Science',
          classLevel: 'Class 12',
          board: 'CBSE',
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to solve');
      }

      const answerObj = json.answer;
      const aiMsg: DoubtMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: answerObj.text || 'Here is the step-by-step conceptual breakdown:',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        stepByStepSolution: answerObj.stepByStepSolution,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: 'Apologies, I encountered an issue. Let me explain: Remember Ohm\'s law V = IR connects potential difference and current. Please try resending your question!',
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100 flex flex-col h-[650px]">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">AI Homework & Doubt Solver</h2>
            <p className="text-xs text-slate-400">
              Explains concepts step-by-step instead of just giving raw answers
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-xs scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-xl rounded-2xl p-4 space-y-2 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-800 border border-slate-700/80 text-slate-200 rounded-tl-none'
              }`}
            >
              {msg.imageUri && (
                <img
                  src={msg.imageUri}
                  alt="Uploaded doubt"
                  className="max-h-48 rounded-xl border border-slate-700 object-cover"
                />
              )}

              <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>

              {msg.stepByStepSolution && (
                <div className="mt-3 p-3 bg-slate-900/90 rounded-xl border border-slate-700 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> Concept: {msg.stepByStepSolution.concept}
                  </div>

                  {msg.stepByStepSolution.formula && (
                    <div className="p-2 bg-slate-950 rounded font-mono text-indigo-300 font-bold text-center">
                      Formula: ${msg.stepByStepSolution.formula}$
                    </div>
                  )}

                  <ol className="list-decimal pl-4 space-y-1 text-slate-300">
                    {msg.stepByStepSolution.steps.map((st, sIdx) => (
                      <li key={sIdx}>{st}</li>
                    ))}
                  </ol>

                  <div className="p-2 bg-emerald-500/20 border border-emerald-500/30 rounded text-emerald-300 font-bold text-center">
                    Final Answer: {msg.stepByStepSolution.finalAnswer}
                  </div>
                </div>
              )}

              <span className="text-[10px] text-slate-400 block text-right">
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 font-bold text-xs">
                U
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-indigo-400 p-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>AI Companion is thinking and writing step-by-step solution...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="shrink-0 space-y-2">
        {selectedImage && (
          <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-xl border border-slate-700 text-xs">
            <span className="text-slate-300 truncate">Image attached</span>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="text-rose-400 ml-auto font-bold"
            >
              Remove
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700 rounded-2xl p-2">
          <label className="p-2 text-slate-400 hover:text-slate-200 cursor-pointer">
            <Image className="w-4 h-4" />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>

          <input
            type="text"
            placeholder="Type your homework question or doubt..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-transparent text-xs text-slate-100 placeholder-slate-400 focus:outline-none px-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
