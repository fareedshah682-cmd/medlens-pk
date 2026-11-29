import { useState, useEffect } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Volume2,
  VolumeX,
  Play,
  Square,
  Sparkles,
  ShieldAlert,
  Globe,
  Languages,
  CheckCircle,
  Copy,
  Check
} from 'lucide-react';
import { speakText, stopSpeech, isSpeechSupported } from '../utils/speechUtils';

export default function SafetyAlert({ data }) {
  const [activeTab, setActiveTab] = useState('roman-urdu'); // 'roman-urdu' | 'english'
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  // Stop speech when unmounting or when new data arrives
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [data]);

  if (!data) return null;

  const {
    summaryEnglish,
    summaryRomanUrdu,
    interactionWarnings = [],
    documentType
  } = data;

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      return;
    }

    const textToSpeak = activeTab === 'roman-urdu' ? summaryRomanUrdu : summaryEnglish;
    if (!textToSpeak) return;

    setIsPlaying(true);
    speakText(textToSpeak, {
      isRomanUrdu: activeTab === 'roman-urdu',
      lang: activeTab === 'roman-urdu' ? 'ur' : 'en-US',
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-5">
      {/* 1. BOLD DRUG INTERACTION & SAFETY WARNINGS (High / Moderate) */}
      {interactionWarnings && interactionWarnings.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <AlertOctagon className="w-5 h-5 text-rose-400 animate-bounce" />
            <h3 className="text-sm sm:text-base font-bold text-rose-300 uppercase tracking-wider">
              Clinical Drug Interaction Alerts ({interactionWarnings.length})
            </h3>
          </div>

          <div className="space-y-3">
            {interactionWarnings.map((warn, index) => {
              const isHigh = warn.severity === 'High';
              return (
                <div
                  key={index}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                    isHigh
                      ? 'bg-rose-950/40 border-rose-500/50 shadow-lg shadow-rose-950/40 ring-1 ring-rose-500/30'
                      : 'bg-amber-950/30 border-amber-500/40 shadow-md shadow-amber-950/30 ring-1 ring-amber-500/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <div
                        className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                          isHigh
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {isHigh ? (
                          <AlertOctagon className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                              isHigh
                                ? 'bg-rose-500 text-white shadow-sm'
                                : 'bg-amber-500 text-slate-950'
                            }`}
                          >
                            {warn.severity} Risk Alert
                          </span>
                          <span className="text-sm font-bold text-white">
                            {warn.drugs}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pt-1">
                          {warn.warning}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. SUMMARY & AUDIO HEADER CARD */}
      <div className="bg-[#0C1220]/90 border border-slate-800/80 rounded-2xl p-5 shadow-xl backdrop-blur-md">
        {/* Header with Language Tabs & Audio Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">
                  Clinical Overview & Patient Guidance
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-800 text-emerald-400 border border-emerald-500/30">
                  {documentType || 'Prescription'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Bilingual translation tailored for patients across Pakistan
              </p>
            </div>
          </div>

          {/* Controls: Audio Listen Aloud & Copy */}
          <div className="flex items-center space-x-2">
            {/* Listen Aloud Button */}
            {isSpeechSupported() && (
              <button
                onClick={handleTogglePlay}
                className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-md ${
                  isPlaying
                    ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/50'
                }`}
                title={isPlaying ? 'Stop voice readout' : 'Listen aloud to summary'}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Voice</span>
                    <span className="flex space-x-0.5 ml-1">
                      <span className="w-1 h-3 bg-white rounded-full animate-bounce" />
                      <span className="w-1 h-3 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1 h-3 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                    </span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Listen Aloud</span>
                  </>
                )}
              </button>
            )}

            {/* Copy Button */}
            <button
              onClick={() =>
                handleCopy(activeTab === 'roman-urdu' ? summaryRomanUrdu : summaryEnglish)
              }
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer text-xs"
              title="Copy summary text"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center space-x-2 pt-4 pb-2">
          <button
            onClick={() => {
              if (isPlaying) stopSpeech();
              setIsPlaying(false);
              setActiveTab('roman-urdu');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'roman-urdu'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Roman Urdu (رومن اردو)</span>
          </button>

          <button
            onClick={() => {
              if (isPlaying) stopSpeech();
              setIsPlaying(false);
              setActiveTab('english');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'english'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>English Summary</span>
          </button>
        </div>

        {/* Summary Content Body */}
        <div className="mt-2 p-4 rounded-xl bg-[#090D16]/60 border border-slate-800/80">
          {activeTab === 'roman-urdu' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-emerald-400 font-medium">
                <span>Mareez aur Ghar Walon k Liye Aasan Urdu Mein:</span>
                <span className="text-[11px] text-slate-500 font-mono">Audio Supported</span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-sans font-normal">
                {summaryRomanUrdu || 'Koi Roman Urdu khulasa dastyab nahi hai.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-emerald-400 font-medium">
                <span>Professional Clinical Pharmacist Summary:</span>
                <span className="text-[11px] text-slate-500 font-mono">Clinical Note</span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-sans font-normal">
                {summaryEnglish || 'No English summary available.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
