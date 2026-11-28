import { ShieldAlert, AlertTriangle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <aside aria-label="Medical disclaimer notice" className="bg-[#0b111e] border-b border-amber-500/20 px-4 py-2 text-xs text-slate-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5 truncate">
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 text-[10px] font-bold uppercase tracking-wider shrink-0">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>Clinical Notice</span>
          </span>
          <span className="truncate text-slate-300 text-xs">
            MedLens PK is an AI-powered informational clinical decision-support tool, not a substitute for professional medical diagnosis or prescription verification.
          </span>
        </div>
        <a
          href="#clinical-disclaimer"
          className="text-amber-400 hover:text-amber-300 text-xs font-semibold underline shrink-0 transition-colors"
        >
          Full Disclaimer &darr;
        </a>
      </div>
    </aside>
  );
}
