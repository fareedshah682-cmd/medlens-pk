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
    <div className="bg-slate-900 border-b border-slate-800 overflow-hidden">
      <div className="ticker-track py-2">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center shrink-0 mx-6 text-[11px] text-slate-200 whitespace-nowrap font-medium">
            <span className="mr-2 text-pink-400">✦</span>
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
      {/* Top Dark Ink Ticker Banner for crisp contrast */}
      <TickerBanner />

      {/* Main Frosted White Header */}
      <header className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xl sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Activity className="w-6 h-6" />
              </div>
              {/* Live indicator dot */}
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-500 ring-2 ring-white" />
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 font-heading">
                  MedLens<span className="text-blue-600">.pk</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 tracking-wide">
                  🇵🇰 PAKISTAN
                </span>
              </div>
              <p className="text-[10px] text-slate-500 hidden sm:block tracking-wide font-medium">
                AI Prescription Decoder · Drug Interactions · Lab Reports
              </p>
            </div>
          </div>

          {/* Right Badges */}
          <div className="flex items-center space-x-2.5">
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700">
              <ShieldAlert className="w-3.5 h-3.5 text-pink-500" />
              <span className="font-semibold">GDGoC COMSATS Lahore 2026</span>
            </div>

            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-50 to-pink-50 border border-blue-200/80 text-xs text-slate-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              <span className="font-semibold">Gemini 4 Hydrogen</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
