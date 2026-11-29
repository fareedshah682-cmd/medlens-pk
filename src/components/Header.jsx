import { Activity, ShieldAlert } from 'lucide-react';

const TICKER_ITEMS = [
  "🇵🇰 Built for Pakistan's Healthcare Ecosystem",
  '🧬 Gemini 4 Hydrogen Vision AI',
  '💊 DRAP Generic Salt Mapping',
  '🗣️ Roman Urdu Audio Guidance',
  '🔒 Zero Patient Data Storage',
  '⚠️ Drug Interaction Detection Engine',
  '🏥 GDGoC COMSATS Lahore 2026',
  '📋 Handwritten Rx Decoder',
  '🧪 CBC / LFT / RFT Lab Analysis',
  '💰 Affordable Generic Alternatives',
];

function TickerBanner() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="bg-gradient-to-r from-emerald-950/80 via-[#060910] to-teal-950/80 border-b border-emerald-500/10 overflow-hidden">
      <div className="ticker-track py-2">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center shrink-0 mx-6 text-[11px] text-slate-400 whitespace-nowrap font-medium">
            <span className="mr-2 text-emerald-500/60">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <>
      {/* Scrolling Ticker Banner */}
      <TickerBanner />

      {/* Main Header */}
      <header className="border-b border-slate-800/60 bg-[#060910]/95 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 ring-1 ring-emerald-400/40">
                <Activity className="w-6 h-6" />
              </div>
              {/* Live indicator dot */}
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-1 ring-[#060910]" />
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white font-heading">
                  MedLens<span className="text-emerald-400">.pk</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 tracking-wide">
                  🇵🇰 PAKISTAN
                </span>
              </div>
              <p className="text-[10px] text-slate-500 hidden sm:block tracking-wide">
                AI Prescription Decoder · Drug Interactions · Lab Reports
              </p>
            </div>
          </div>

          {/* Right Badges */}
          <div className="flex items-center space-x-2.5">
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800/80 text-xs text-slate-400">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-medium">GDGoC COMSATS Lahore 2026</span>
            </div>

            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-950/60 to-teal-950/60 border border-emerald-500/25 text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-semibold">Gemini 4 Hydrogen</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
