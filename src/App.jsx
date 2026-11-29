import { useState } from 'react';
import DisclaimerBanner from './components/DisclaimerBanner';
import Header from './components/Header';
import UploadZone from './components/UploadZone';
import SafetyAlert from './components/SafetyAlert';
import MedCard from './components/MedCard';
import ChatBar from './components/ChatBar';
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  FileSearch,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  Info,
  Languages,
  ShieldCheck
} from 'lucide-react';

export default function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isFallbackMode, setIsFallbackMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);
  const [selectedSampleId, setSelectedSampleId] = useState(null);
  const [apiKeyInput, setApiKeyInput] = useState('');

  const handleAnalysisStart = () => {
    setIsLoading(true);
    setErrorMessage(null);
    setAnalysisResult(null);
    setIsFallbackMode(false);
  };

  const handleAnalysisSuccess = (result, fallback = false) => {
    setIsLoading(false);
    setAnalysisResult(result);
    setIsFallbackMode(fallback);
    setErrorMessage(null);

    // Smooth scroll down to results section
    setTimeout(() => {
      const resultsEl = document.getElementById('clinical-results');
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  const handleAnalysisError = (err) => {
    setIsLoading(false);
    setErrorMessage(err);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setCurrentImage(null);
    setSelectedSampleId(null);
    setErrorMessage(null);
    setIsFallbackMode(false);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* 1. Compact Top Medical Disclaimer Slim Notice Bar */}
      <DisclaimerBanner />

      {/* 2. Main Navigation Header */}
      <Header />

      {/* 3. Hero & Main Workflow Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 pt-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Multimodal Clinical Pharmacist AI for Pakistan</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-heading">
            Decode Prescriptions, Lab Reports &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
              Drug Interactions
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Deciphers handwritten doctor slips, provides Roman Urdu patient guidance, computes visual morning/night pill schedules, and recommends affordable Pakistani generic medicines.
          </p>

          {/* Subtle 3-Item Trust Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1 text-xs">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-medium">DRAP Generic Salt Mapping</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300">
              <Languages className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-medium">Roman Urdu Audio Guidance</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-medium">Zero-Storage Privacy</span>
            </div>
          </div>
        </div>

        {/* Upload Zone & 1-Click Preset Cards */}
        <UploadZone
          onAnalysisStart={handleAnalysisStart}
          onAnalysisSuccess={handleAnalysisSuccess}
          onAnalysisError={handleAnalysisError}
          isLoading={isLoading}
          currentImage={currentImage}
          setCurrentImage={setCurrentImage}
          selectedSampleId={selectedSampleId}
          setSelectedSampleId={setSelectedSampleId}
        />

        {/* Error Display Card */}
        {errorMessage && (
          <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-300 flex items-start space-x-3 shadow-lg">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm space-y-2 flex-1">
              <h4 className="font-bold text-white font-heading">Document Analysis Notice</h4>
              <p>{errorMessage}</p>

              {errorMessage.includes('GEMINI_API_KEY') && (
                <div className="pt-2">
                  <p className="text-xs text-slate-300 mb-1.5 font-medium">
                    You can paste your Gemini API key below to save it in browser storage:
                  </p>
                  <div className="flex flex-wrap items-center gap-2 max-w-lg">
                    <input
                      type="password"
                      placeholder="Paste Gemini API Key (e.g. AQ... or AIza...)"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      className="flex-1 min-w-[220px] px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      onClick={() => {
                        if (apiKeyInput.trim()) {
                          localStorage.setItem('medlens_gemini_api_key', apiKeyInput.trim());
                          setErrorMessage(null);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Save Key
                    </button>
                  </div>
                </div>
              )}

              <p className="text-xs text-rose-300/80 pt-1">
                Tip: You can also click any of the <strong>3 Sample Document Presets</strong> above for an instant clinical verification test!
              </p>
            </div>
          </div>
        )}

        {/* Clinical Results Section */}
        {analysisResult && (
          <section id="clinical-results" className="space-y-6 pt-4 scroll-mt-24">
            {/* Status bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0f172a]/90 border border-slate-800 backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold text-white font-heading">
                  Document Decoded: {analysisResult.documentType || 'Prescription Slip'}
                </span>
                {isFallbackMode && (
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono tabular-nums bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    Judge Verification Preset
                  </span>
                )}
              </div>

              <button
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-white underline cursor-pointer self-start sm:self-auto"
              >
                Scan Another Document
              </button>
            </div>

            {/* Safety & Audio Header (English & Roman Urdu summaries, Web Speech API player, and interaction alerts) */}
            <SafetyAlert data={analysisResult} />

            {/* Visual Medicine & Lab Cards */}
            <MedCard data={analysisResult} />
          </section>
        )}
      </main>

      {/* 4. Clinical Footer & Full Medical Disclaimer */}
      <footer id="clinical-disclaimer" className="border-t border-slate-800/80 bg-[#060910] py-8 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          {/* Full Clinical Disclaimer Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/20 text-left space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span className="uppercase tracking-wider font-heading">Comprehensive Clinical Disclaimer</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">
              MedLens PK is an artificial intelligence-powered clinical decision-support and educational assistant tailored for Pakistan's healthcare ecosystem. It transcribes handwritten prescriptions, identifies DRAP-registered pharmaceutical generic salts, and flags potential drug-drug interactions. It is <strong>NOT</strong> an official medical diagnostic device and does not replace the professional clinical judgment, prescription verification, or diagnostic advice of a licensed physician or registered pharmacist. Never alter, discontinue, or initiate any medical treatment without consulting your healthcare provider.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-800/60 text-slate-400 text-center sm:text-left">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-slate-300 font-heading">MedLens PK</span>
              <span>•</span>
              <span>GDGoC COMSATS Lahore Problem to Product 2026</span>
            </div>
            <p className="text-slate-500 text-[11px]">
              Built with React, Tailwind CSS & Gemini 4 Hydrogen Vision. Zero patient data persisted.
            </p>
          </div>
        </div>
      </footer>
      {/* 5. Floating Clinical Pharmacist AI Chatbot */}
      <ChatBar analysisResult={analysisResult} />
    </div>
  );
}
