import { useState } from 'react';
import { ShieldAlert, AlertTriangle, X, Info } from 'lucide-react';

export default function DisclaimerBanner() {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) {
    return (
      <div className="bg-[#0c1322] border-b border-amber-500/20 px-4 py-1.5 flex items-center justify-between text-xs text-amber-300/80">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Informational Clinical Decision-Support Tool • Non-Diagnostic • Always consult a licensed doctor</span>
        </div>
        <button
          onClick={() => setIsDismissed(false)}
          className="text-amber-400/80 hover:text-amber-300 underline font-medium ml-2 cursor-pointer"
        >
          View Full Disclaimer
        </button>
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-amber-950/40 border-b border-amber-500/30 px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center space-x-3">
          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0 mt-0.5 sm:mt-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-slate-200">
            <span className="font-semibold text-amber-300 uppercase tracking-wide mr-2">
              Critical Medical Disclaimer:
            </span>
            <span className="text-slate-300">
              MedLens PK is an AI-powered informational assistant designed to decode doctor handwriting and Pakistani brand names. It is{' '}
              <strong className="text-amber-200 underline font-semibold">NOT</strong> a substitute for professional medical diagnosis, clinical judgment, or prescription verification. Never start, discontinue, or alter dosages without consulting your registered medical practitioner or licensed pharmacist.
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsDismissed(true)}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-md hover:bg-white/5 transition-colors cursor-pointer shrink-0"
          title="Dismiss banner"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
