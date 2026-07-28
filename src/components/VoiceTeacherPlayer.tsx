import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, FastForward, RotateCcw, Languages, Sparkles } from 'lucide-react';

interface VoiceTeacherProps {
  textToRead: string;
  chapterTitle: string;
  language: 'English' | 'Hindi' | 'Hinglish';
}

export const VoiceTeacherPlayer: React.FC<VoiceTeacherProps> = ({
  textToRead,
  chapterTitle,
  language,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [selectedLang, setSelectedLang] = useState<'English' | 'Hindi' | 'Hinglish'>(language);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Cleanup speech on unmount
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech Synthesis API is not supported in this browser.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
      } else {
        window.speechSynthesis.cancel();
        // Prepare clean text without markdown symbols
        const cleanText = textToRead
          .replace(/[*#_$`\\]/g, '')
          .replace(/\(Anudhavan Veg\)/g, 'Anudhavan Veg')
          .slice(0, 1500); // Read concise portion

        const utterance = new SpeechSynthesisUtterance(
          `Namaste! Today we are learning ${chapterTitle}. ${cleanText}`
        );

        // Language code setup
        if (selectedLang === 'Hindi') {
          utterance.lang = 'hi-IN';
        } else if (selectedLang === 'Hinglish') {
          utterance.lang = 'en-IN';
        } else {
          utterance.lang = 'en-US';
        }

        utterance.rate = playbackSpeed;

        utterance.onend = () => {
          setIsPlaying(false);
        };

        utterance.onerror = () => {
          setIsPlaying(false);
        };

        window.speechSynthesis.speak(utterance);
        setCurrentUtterance(utterance);
        setIsPlaying(true);
      }
    }
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (isPlaying) {
      handleStop();
    }
  };

  return (
    <div className="bg-slate-800/90 border border-indigo-500/30 rounded-2xl p-4 shadow-xl text-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Voice Avatar & Status */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center p-0.5 shadow-lg shadow-indigo-500/20 shrink-0">
          <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
            <Volume2 className={`w-5 h-5 ${isPlaying ? 'text-pink-400 animate-pulse' : 'text-indigo-400'}`} />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">AI Voice Teacher</span>
            <span className="px-2 py-0.5 text-[10px] bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30 font-medium flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Audio Mode
            </span>
          </div>
          <p className="text-xs text-slate-400">
            {isPlaying ? 'Listening to lesson...' : 'Listen to full chapter notes in natural voice'}
          </p>
        </div>
      </div>

      {/* Play Controls & Settings */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Language selector */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-700/80 rounded-lg p-1 text-xs">
          <Languages className="w-3.5 h-3.5 text-indigo-400 ml-1" />
          {(['English', 'Hindi', 'Hinglish'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setSelectedLang(lang);
                if (isPlaying) handleStop();
              }}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                selectedLang === lang
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition transform active:scale-95"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
          <span>{isPlaying ? 'Pause Voice' : 'Listen Notes'}</span>
        </button>

        {/* Stop Button */}
        {isPlaying && (
          <button
            onClick={handleStop}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
            title="Stop Playback"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        {/* Speed Controls */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-700/80 rounded-lg p-1 text-xs">
          <FastForward className="w-3.5 h-3.5 text-slate-400 ml-1" />
          {[0.75, 1, 1.25, 1.5, 2].map((spd) => (
            <button
              key={spd}
              onClick={() => handleSpeedChange(spd)}
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition ${
                playbackSpeed === spd
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
