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
  Sparkles,
  ShieldAlert,
  Languages,
  ShieldCheck,
  Pill,
  Zap,
  Eye,
  Heart,
  FileSearch,
  ArrowDown
} from 'lucide-react';

/* ═══ Stat Card ═══ */
function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div>
        <p className="text-lg font-extrabold text-white font-heading leading-none">{value}</p>
        <p className="text-[10px] text-slate-500 font-medium mt-0.5">{label}</p>
      </div>
    </div>
  );
}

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
    setTimeout(() => {
      const resultsEl = document.getElementById('clinical-results');
      if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    <div className="min-h-screen bg-[#060910] text-[#F8FAFC] flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200 relative">
      {/* Subtle Desktop Side-Line Framing Rails (2xl+) */}
      <aside aria-hidden="true" className="hidden 2xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 pointer-events-none select-none">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-emerald-500/40 to-emerald-500/10" />
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase">
            MedLens PK · Clinical AI
          </span>
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent via-teal-500/40 to-teal-500/10" />
      </aside>

      <aside aria-hidden="true" className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 pointer-events-none select-none">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-teal-500/40 to-teal-500/10" />
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
          <span className="[writing-mode:vertical-rl] text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase">
            DRAP Verified · Zero Storage
          </span>
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent via-emerald-500/40 to-emerald-500/10" />
      </aside>

      {/* 1. Disclaimer */}
      <DisclaimerBanner />

      {/* 2. Header + Ticker */}
      <Header />

      {/* 3. Main Content */}
      <main className="flex-1 relative">

        {/* ══════ HERO SECTION ══════ */}
        <section className="relative overflow-hidden">
          {/* Mesh gradient orbs */}
          <div className="mesh-orb w-[500px] h-[500px] bg-emerald-500/20 top-[-100px] left-[-150px]" />
          <div className="mesh-orb w-[400px] h-[400px] bg-teal-500/15 top-[50px] right-[-100px]" style={{ animationDelay: '5s' }} />
          <div className="mesh-orb w-[300px] h-[300px] bg-amber-500/10 bottom-[-50px] left-[40%]" style={{ animationDelay: '10s' }} />

          {/* Dot grid overlay */}
          <div className="absolute inset-0 dot-pattern opacity-40" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto space-y-6">

              {/* Top badge */}
              <div className="animate-fade-in-up inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Multimodal Clinical Pharmacist AI for Pakistan</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Main headline */}
              <h1 className="animate-fade-in-up delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-heading leading-[1.1]">
                Decode Prescriptions{' '}
                <span className="text-shimmer">
                  &amp; Drug Interactions
                </span>
              </h1>

              {/* Subtitle */}
              <p className="animate-fade-in-up delay-200 text-sm sm:text-base lg:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
                Upload a handwritten doctor slip or lab report — MedLens AI deciphers it, provides{' '}
                <span className="text-emerald-400 font-medium">Roman Urdu patient guidance</span>,
                computes visual pill schedules, flags drug interactions, and recommends{' '}
                <span className="text-amber-400 font-medium">affordable Pakistani generics</span>.
              </p>

              {/* Trust strip */}
              <div className="animate-fade-in-up delay-300 flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
                {[
                  { icon: CheckCircle, text: 'DRAP Generic Salt Mapping', color: 'text-emerald-400' },
                  { icon: Languages, text: 'Roman Urdu Audio Guidance', color: 'text-teal-400' },
                  { icon: ShieldCheck, text: 'Zero-Storage Privacy', color: 'text-amber-400' },
                ].map((item, i) => (
                  <div key={i} className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-xs backdrop-blur-sm">
                    <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                    <span className="text-slate-300 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Scroll CTA */}
              <div className="animate-fade-in-up delay-400 pt-4">
                <a href="#upload-section"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-semibold shadow-lg shadow-emerald-900/40 transition-all hover:shadow-xl hover:shadow-emerald-900/50 hover:-translate-y-0.5">
                  <Eye className="w-4 h-4" />
                  <span>Analyze a Document</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>

            {/* Stats Row */}
            <div className="animate-fade-in-up delay-500 mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
              <StatCard icon={Pill} value="80k+" label="DRAP Generic Salts" color="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" />
              <StatCard icon={Zap} value="<3s" label="AI Analysis Time" color="bg-teal-500/15 text-teal-400 border border-teal-500/20" />
              <StatCard icon={Heart} value="2" label="Bilingual Summaries" color="bg-rose-500/15 text-rose-400 border border-rose-500/20" />
              <StatCard icon={ShieldAlert} value="100%" label="Drug Interaction Scan" color="bg-amber-500/15 text-amber-400 border border-amber-500/20" />
            </div>
          </div>

          {/* Gradient divider line */}
          <div className="gradient-line-animated" />

          {/* Secondary Reverse Running Clinical Capabilities Banner */}
          <div className="bg-[#080d18]/90 border-b border-slate-800/60 overflow-hidden">
            <div className="ticker-track-reverse py-2">
              {[
                'Augmentin → Amoxicillin + Clavulanic Acid',
                'Risek → Omeprazole (Getz Pharma)',
                'Glucophage → Metformin HCl',
                'Lipiget → Atorvastatin',
                '1+0+1 / BD / TDS / OD Schedule Parsing',
                'CBC · LFT · RFT · HbA1c · Lipid Profile',
                'High & Moderate Drug Interaction Flags',
                'English + Roman Urdu Voice Playback',
                'Augmentin → Amoxicillin + Clavulanic Acid',
                'Risek → Omeprazole (Getz Pharma)',
                'Glucophage → Metformin HCl',
                'Lipiget → Atorvastatin',
                '1+0+1 / BD / TDS / OD Schedule Parsing',
                'CBC · LFT · RFT · HbA1c · Lipid Profile',
                'High & Moderate Drug Interaction Flags',
                'English + Roman Urdu Voice Playback',
              ].map((item, idx) => (
                <span key={idx} className="inline-flex items-center shrink-0 mx-5 text-[11px] font-mono text-slate-400 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400/70 mr-2.5" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ UPLOAD & RESULTS ══════ */}
        <section id="upload-section" className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 scroll-mt-20">
          {/* 3-Step Workflow Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { step: '01', title: 'Upload or Pick Sample', desc: 'Snap a prescription, lab report, or test a 1-click preset' },
              { step: '02', title: 'Gemini Vision Decodes', desc: 'Extracts salts, timings, interactions & DRAP generics' },
              { step: '03', title: 'Listen & Ask AI Chat', desc: 'Hear Roman Urdu guidance or ask follow-ups via text/voice' },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0C1220]/70 border border-slate-800/70">
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-[11px] font-bold shrink-0">
                  {s.step}
                </span>
                <div>
                  <p className="text-xs font-bold text-white font-heading">{s.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{s.desc}</p>
                </div>
              </div>
            ))}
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
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-300 flex items-start space-x-3 shadow-lg animate-fade-in-up">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm space-y-2 flex-1">
                <h4 className="font-bold text-white font-heading">Document Analysis Notice</h4>
                <p>{errorMessage}</p>

                {errorMessage.includes('GEMINI_API_KEY') && (
                  <div className="pt-2">
                    <p className="text-xs text-slate-300 mb-1.5 font-medium">
                      Paste your Gemini API key below to save it in browser storage:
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
                        onClick={() => { if (apiKeyInput.trim()) { localStorage.setItem('medlens_gemini_api_key', apiKeyInput.trim()); setErrorMessage(null); } }}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        Save Key
                      </button>
                    </div>
                  </div>
                )}

                <p className="text-xs text-rose-300/80 pt-1">
                  Tip: Click any <strong>Sample Document</strong> above for instant clinical verification!
                </p>
              </div>
            </div>
          )}

          {/* Clinical Results Section */}
          {analysisResult && (
            <section id="clinical-results" className="space-y-6 pt-4 scroll-mt-24 animate-fade-in-up">
              {/* Status bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0C1220]/90 border border-slate-800 backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-bold text-white font-heading">
                    Document Decoded: {analysisResult.documentType || 'Prescription Slip'}
                  </span>
                  {isFallbackMode && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono tabular-nums bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      Demo Preset
                    </span>
                  )}
                </div>
                <button onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer self-start sm:self-auto">
                  Scan Another Document
                </button>
              </div>

              <SafetyAlert data={analysisResult} />
              <MedCard data={analysisResult} />
            </section>
          )}
        </section>
      </main>

      {/* 4. Professional Footer */}
      <footer id="clinical-disclaimer" className="border-t border-slate-800/60 bg-[#040710] mt-12 text-xs text-slate-500">
        {/* Gradient separator */}
        <div className="gradient-line-animated" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Column */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <span className="text-lg font-extrabold text-white font-heading">
                  MedLens<span className="text-emerald-400">.pk</span>
                </span>
              </div>
              <p className="text-slate-500 leading-relaxed text-xs">
                AI-powered clinical pharmacist assistant built for Pakistan's healthcare ecosystem. Decodes prescriptions, lab reports, and drug interactions.
              </p>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">React 19</span>
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">Tailwind CSS</span>
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">Gemini AI</span>
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">Vercel</span>
              </div>
            </div>

            {/* Features Column */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-heading">Key Features</h4>
              <ul className="space-y-2 text-slate-500 text-xs">
                {[
                  'Handwritten Prescription OCR (Urdu + English)',
                  'DRAP-Registered Generic Salt Alternatives',
                  'Drug-Drug Interaction Detection',
                  'Visual Morning/Afternoon/Night Pill Schedule',
                  'Roman Urdu Patient Audio Guidance',
                  'CBC / LFT / RFT Lab Report Analysis',
                  'AI Chat with Voice Commands',
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-emerald-500/60 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Disclaimer Column */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-heading flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                Clinical Disclaimer
              </h4>
              <p className="text-slate-500 leading-relaxed text-[11px]">
                MedLens PK is an AI-powered clinical decision-support and educational assistant. It is <strong className="text-slate-300">NOT</strong> an official medical diagnostic device and does not replace professional clinical judgment, prescription verification, or diagnostic advice of a licensed physician or registered pharmacist. Never alter, discontinue, or initiate any treatment without consulting your healthcare provider.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-slate-800/60 text-slate-600 text-[11px]">
            <div className="flex items-center space-x-2">
              <Activity className="w-3.5 h-3.5 text-emerald-500/60" />
              <span className="font-semibold text-slate-400">MedLens PK</span>
              <span>•</span>
              <span>GDGoC COMSATS Lahore · Problem to Product 2026</span>
            </div>
            <p className="text-slate-600">
              Built with React, Tailwind CSS &amp; Gemini 4 Hydrogen Vision. Zero patient data persisted.
            </p>
          </div>
        </div>
      </footer>

      {/* 5. ChatBar FAB */}
      <ChatBar analysisResult={analysisResult} />
    </div>
  );
}
