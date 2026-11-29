import { useState, useEffect } from 'react';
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
  ArrowDown
} from 'lucide-react';

const HERO_CYCLING_WORDS = [
  'Prescriptions',
  'Lab Reports',
  'Drug Interactions',
  'Generic Salts'
];

/* ═══ Stat Card (Light) ═══ */
function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/90 border border-slate-200/90 shadow-xs backdrop-blur-sm hover:border-blue-300 transition-colors">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div>
        <p className="text-lg font-extrabold text-slate-900 font-heading leading-none">{value}</p>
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
  const [wordIndex, setWordIndex] = useState(0);

  // Cycle animated hero text every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_CYCLING_WORDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-pink-200 selection:text-slate-900 relative">
      {/* Subtle Desktop Side-Line Framing Rails (2xl+) */}
      <aside aria-hidden="true" className="hidden 2xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 pointer-events-none select-none">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-blue-400/50 to-blue-300/20" />
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
          <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-mono tracking-[0.25em] text-slate-400 uppercase">
            MedLens PK · Clinical AI
          </span>
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent via-pink-400/50 to-pink-300/20" />
      </aside>

      <aside aria-hidden="true" className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 pointer-events-none select-none">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-pink-400/50 to-pink-300/20" />
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse shadow-[0_0_8px_rgba(236,72,153,0.6)]" />
          <span className="[writing-mode:vertical-rl] text-[10px] font-mono tracking-[0.25em] text-slate-400 uppercase">
            DRAP Verified · Zero Storage
          </span>
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent via-blue-400/50 to-blue-300/20" />
      </aside>

      {/* 1. Disclaimer */}
      <DisclaimerBanner />

      {/* 2. Header + Ticker */}
      <Header />

      {/* 3. Main Content */}
      <main className="flex-1 relative">

        {/* ══════ HERO SECTION (2-Column with Animated Text & Hero Image) ══════ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/60">
          {/* Soft Blue & Baby Pink Mesh Orbs */}
          <div className="mesh-orb w-[460px] h-[460px] bg-blue-300/25 top-[-120px] left-[-140px]" />
          <div className="mesh-orb w-[420px] h-[420px] bg-pink-300/25 top-[20px] right-[-100px]" style={{ animationDelay: '5s' }} />
          <div className="mesh-orb w-[280px] h-[280px] bg-indigo-200/25 bottom-[-60px] left-[38%]" style={{ animationDelay: '10s' }} />

          {/* Light Dot grid overlay */}
          <div className="absolute inset-0 dot-pattern opacity-60" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

              {/* Left Column: Animated Copy & CTA */}
              <div className="lg:col-span-7 text-center lg:text-left space-y-5">
                {/* Top badge */}
                <div className="animate-fade-in-up inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-blue-700 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  <span>Multimodal Clinical Pharmacist AI for Pakistan</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                </div>

                {/* Main Animated Headline */}
                <h1 className="animate-fade-in-up delay-100 text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 font-heading leading-[1.12]">
                  Decode{' '}
                  <span key={wordIndex} className="inline-block text-shimmer animate-word-cycle">
                    {HERO_CYCLING_WORDS[wordIndex]}
                  </span>
                  <br />
                  <span className="text-slate-900">in Seconds.</span>
                </h1>

                {/* Subtitle */}
                <p className="animate-fade-in-up delay-200 text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Upload a handwritten doctor slip or lab report — MedLens AI deciphers it, provides{' '}
                  <span className="text-blue-600 font-semibold">Roman Urdu audio guidance</span>,
                  computes visual pill schedules, flags drug interactions, and maps{' '}
                  <span className="text-pink-600 font-semibold">affordable Pakistani generics</span>.
                </p>

                {/* Trust Strip */}
                <div className="animate-fade-in-up delay-300 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 pt-1">
                  {[
                    { icon: CheckCircle, text: 'DRAP Generic Salt Mapping', color: 'text-blue-600' },
                    { icon: Languages, text: 'Roman Urdu Audio', color: 'text-pink-500' },
                    { icon: ShieldCheck, text: 'Zero-Storage Privacy', color: 'text-slate-900' },
                  ].map((item, i) => (
                    <div key={i} className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs shadow-xs">
                      <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                      <span className="text-slate-700 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="animate-fade-in-up delay-400 flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                  <a href="#upload-section"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-semibold shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5">
                    <Eye className="w-4 h-4" />
                    <span>Analyze a Document</span>
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                  </a>
                  <a href="#upload-section"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-sm font-semibold transition-all">
                    <Zap className="w-4 h-4 text-pink-500" />
                    <span>Try Sample Slips</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Illustration */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-in-up delay-300">
                <div className="relative max-w-md w-full">
                  {/* Soft ambient glow behind image */}
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-400/20 via-pink-300/20 to-indigo-300/20 blur-2xl" />
                  <div className="relative rounded-3xl bg-white/80 p-2.5 border border-slate-200/90 shadow-xl shadow-slate-900/10 backdrop-blur-sm animate-float">
                    <img
                      src="/hero-illustration.jpg"
                      alt="MedLens PK AI scanning prescription and diagnostic lab report"
                      className="w-full h-auto rounded-2xl object-cover"
                    />
                    {/* Floating clinical accuracy badge */}
                    <div className="absolute -bottom-3 -left-3 sm:left-4 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-lg flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 font-heading leading-none">Gemini 4 Hydrogen Vision</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Urdu + English Rx OCR</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Stats Row */}
            <div className="animate-fade-in-up delay-500 mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard icon={Pill} value="80k+" label="DRAP Generic Salts" color="bg-blue-50 text-blue-600 border border-blue-200" />
              <StatCard icon={Zap} value="<3s" label="AI Analysis Time" color="bg-pink-50 text-pink-600 border border-pink-200" />
              <StatCard icon={Heart} value="2" label="Bilingual Summaries" color="bg-slate-100 text-slate-900 border border-slate-200" />
              <StatCard icon={ShieldAlert} value="100%" label="Drug Interaction Scan" color="bg-blue-50 text-blue-600 border border-blue-200" />
            </div>
          </div>

          {/* Gradient divider line */}
          <div className="gradient-line-animated" />

          {/* Secondary Reverse Running Clinical Capabilities Banner */}
          <div className="bg-white border-b border-slate-200/80 overflow-hidden">
            <div className="ticker-track-reverse py-2.5">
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
                <span key={idx} className="inline-flex items-center shrink-0 mx-5 text-[11px] font-mono text-slate-600 whitespace-nowrap">
                  <span className={`w-1.5 h-1.5 rounded-full mr-2.5 ${idx % 2 === 0 ? 'bg-blue-500' : 'bg-pink-500'}`} />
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
              { step: '01', title: 'Upload or Pick Sample', desc: 'Snap a prescription, lab report, or test a 1-click preset', badge: 'bg-blue-50 border-blue-200 text-blue-700' },
              { step: '02', title: 'Gemini Vision Decodes', desc: 'Extracts salts, timings, interactions & DRAP generics', badge: 'bg-pink-50 border-pink-200 text-pink-700' },
              { step: '03', title: 'Listen & Ask AI Chat', desc: 'Hear Roman Urdu guidance or ask follow-ups via text/voice', badge: 'bg-slate-900 border-slate-900 text-white' },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                <span className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-bold shrink-0 ${s.badge}`}>
                  {s.step}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 font-heading">{s.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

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
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3 shadow-sm animate-fade-in-up">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm space-y-2 flex-1">
                <h4 className="font-bold text-slate-900 font-heading">Document Analysis Notice</h4>
                <p>{errorMessage}</p>

                {errorMessage.includes('GEMINI_API_KEY') && (
                  <div className="pt-2">
                    <p className="text-xs text-slate-700 mb-1.5 font-medium">
                      Paste your Gemini API key below to save it in browser storage:
                    </p>
                    <div className="flex flex-wrap items-center gap-2 max-w-lg">
                      <input
                        type="password"
                        placeholder="Paste Gemini API Key (e.g. AQ... or AIza...)"
                        value={apiKeyInput}
                        onChange={(e) => setApiKeyInput(e.target.value)}
                        className="flex-1 min-w-[220px] px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
                      />
                      <button
                        onClick={() => { if (apiKeyInput.trim()) { localStorage.setItem('medlens_gemini_api_key', apiKeyInput.trim()); setErrorMessage(null); } }}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        Save Key
                      </button>
                    </div>
                  </div>
                )}

                <p className="text-xs text-rose-700 pt-1">
                  Tip: Click any <strong>Sample Document</strong> above for instant clinical verification!
                </p>
              </div>
            </div>
          )}

          {/* Clinical Results Section */}
          {analysisResult && (
            <section id="clinical-results" className="space-y-6 pt-4 scroll-mt-24 animate-fade-in-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-bold text-slate-900 font-heading">
                    Document Decoded: {analysisResult.documentType || 'Prescription Slip'}
                  </span>
                  {isFallbackMode && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono tabular-nums bg-pink-50 text-pink-700 border border-pink-200">
                      Demo Preset
                    </span>
                  )}
                </div>
                <button onClick={handleReset}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline cursor-pointer self-start sm:self-auto">
                  Scan Another Document
                </button>
              </div>

              <SafetyAlert data={analysisResult} />
              <MedCard data={analysisResult} />
            </section>
          )}
        </section>
      </main>

      {/* 4. Professional Light Footer */}
      <footer id="clinical-disclaimer" className="border-t border-slate-200 bg-white mt-12 text-xs text-slate-500">
        <div className="gradient-line-animated" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-pink-500 flex items-center justify-center text-white">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <span className="text-lg font-extrabold text-slate-900 font-heading">
                  MedLens<span className="text-blue-600">.pk</span>
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed text-xs">
                AI-powered clinical pharmacist assistant built for Pakistan's healthcare ecosystem. Decodes prescriptions, lab reports, and drug interactions.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                <span className="px-2 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">React 19</span>
                <span className="px-2 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">Tailwind CSS</span>
                <span className="px-2 py-1 rounded bg-blue-50 border border-blue-200 text-blue-700 font-medium">Gemini AI</span>
                <span className="px-2 py-1 rounded bg-pink-50 border border-pink-200 text-pink-700 font-medium">Vercel</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-heading">Key Features</h4>
              <ul className="space-y-2 text-slate-600 text-xs">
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
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i % 2 === 0 ? 'bg-blue-500' : 'bg-pink-500'}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-pink-600 uppercase tracking-wider font-heading flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                Clinical Disclaimer
              </h4>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                MedLens PK is an AI-powered clinical decision-support and educational assistant. It is <strong className="text-slate-900">NOT</strong> an official medical diagnostic device and does not replace professional clinical judgment, prescription verification, or diagnostic advice of a licensed physician or registered pharmacist. Never alter, discontinue, or initiate any treatment without consulting your healthcare provider.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-slate-200 text-slate-500 text-[11px]">
            <div className="flex items-center space-x-2">
              <Activity className="w-3.5 h-3.5 text-blue-600" />
              <span className="font-semibold text-slate-900">MedLens PK</span>
              <span>•</span>
              <span>GDGoC COMSATS Lahore · Problem to Product 2026</span>
            </div>
            <p className="text-slate-500">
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
