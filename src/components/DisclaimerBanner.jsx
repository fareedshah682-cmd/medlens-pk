import { AlertTriangle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <aside aria-label="Medical disclaimer notice" className="bg-pink-50/90 border-b border-pink-200/80 px-4 py-2 text-xs text-slate-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5 truncate">
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-pink-100 text-pink-700 border border-pink-200 text-[10px] font-bold uppercase tracking-wider shrink-0">
            <AlertTriangle className="w-3 h-3 text-pink-600" />
            <span>Clinical Notice</span>
          </span>
          <span className="truncate text-slate-700 text-xs font-medium">
            MedLens PK is an AI-powered informational clinical decision-support tool, not a substitute for professional medical diagnosis or prescription verification.
          </span>
        </div>
        <a
          href="#clinical-disclaimer"
          className="text-blue-600 hover:text-blue-700 text-xs font-semibold underline shrink-0 transition-colors"
        >
          Full Disclaimer &darr;
        </a>
      </div>
    </aside>
  );
}
