import { useState, useEffect } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Volume2,
  Square,
  Sparkles,
  Globe,
  Languages,
  Copy,
  Check
} from 'lucide-react';
import { speakText, stopSpeech, isSpeechSupported } from '../utils/speechUtils';

export default function SafetyAlert({ data }) {
  const [activeTab, setActiveTab] = useState('roman-urdu');
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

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
      {/* 1. BOLD DRUG INTERACTION & SAFETY WARNINGS */}
      {interactionWarnings && interactionWarnings.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <AlertOctagon className="w-5 h-5 text-rose-600 animate-bounce" />
            <h3 className="text-sm sm:text-base font-bold text-rose-700 uppercase tracking-wider font-heading">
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
                      ? 'bg-rose-50/90 border-rose-300 shadow-md shadow-rose-100 ring-1 ring-rose-200'
                      : 'bg-amber-50/90 border-amber-300 shadow-sm shadow-amber-100 ring-1 ring-amber-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <div
                        className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                          isHigh
                            ? 'bg-rose-100 text-rose-600 border border-rose-200'
                            : 'bg-amber-100 text-amber-600 border border-amber-200'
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
                                ? 'bg-rose-600 text-white shadow-xs'
                                : 'bg-amber-500 text-slate-950'
                            }`}
                          >
                            {warn.severity} Risk Alert
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {warn.drugs}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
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
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Clinical Overview &amp; Patient Guidance
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-pink-50 text-pink-700 border border-pink-200">
                  {documentType || 'Prescription'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Bilingual translation tailored for patients across Pakistan
              </p>
            </div>
          </div>

          {/* Controls: Audio Listen Aloud & Copy */}
          <div className="flex items-center space-x-2">
            {isSpeechSupported() && (
              <button
                onClick={handleTogglePlay}
                className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-sm ${
                  isPlaying
                    ? 'bg-pink-600 hover:bg-pink-500 text-white animate-pulse'
                    : 'bg-blue-600 hover:bg-blue-500 text-white'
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

            <button
              onClick={() =>
                handleCopy(activeTab === 'roman-urdu' ? summaryRomanUrdu : summaryEnglish)
              }
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer text-xs"
              title="Copy summary text"
            >
              {copied ? <Check className="w-4 h-4 text-blue-600" /> : <Copy className="w-4 h-4" />}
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
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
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
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>English Summary</span>
          </button>
        </div>

        {/* Summary Content Body */}
        <div className="mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          {activeTab === 'roman-urdu' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-blue-600 font-semibold">
                <span>Mareez aur Ghar Walon k Liye Aasan Urdu Mein:</span>
                <span className="text-[11px] text-slate-400 font-mono">Audio Supported</span>
              </div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-sans font-normal">
                {summaryRomanUrdu || 'Koi Roman Urdu khulasa dastyab nahi hai.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-blue-600 font-semibold">
                <span>Professional Clinical Pharmacist Summary:</span>
                <span className="text-[11px] text-slate-400 font-mono">Clinical Note</span>
              </div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-sans font-normal">
                {summaryEnglish || 'No English summary available.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
