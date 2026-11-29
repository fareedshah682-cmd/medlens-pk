import {
  Pill,
  Sun,
  Sunset,
  Moon,
  Utensils,
  Clock,
  Tag,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  FlaskConical
} from 'lucide-react';

export default function MedCard({ data }) {
  if (!data) return null;

  const {
    medicines = [],
    abnormalLabs = [],
    documentType
  } = data;

  const isLabReport = documentType === 'Lab Report' || abnormalLabs.length > 0;

  return (
    <div className="space-y-6">
      {/* SECTION 1: MEDICINE DOSING SCHEDULE & GENERIC SAVINGS (If Prescriptions) */}
      {medicines && medicines.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Pill className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                Prescribed Medicines & Dosing Schedule ({medicines.length})
              </h3>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline-block">
              Parsed from doctor handwriting & frequency notation (1+0+1, etc.)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {medicines.map((med, idx) => (
              <div
                key={idx}
                className="bg-[#0C1220]/90 border border-slate-800/80 hover:border-emerald-500/30 rounded-2xl p-5 shadow-lg transition-all duration-200 flex flex-col justify-between space-y-4 backdrop-blur-sm"
              >
                {/* Card Top: Brand Name, Active Salt & Purpose */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {med.brandName}
                      </h4>
                      <p className="text-xs font-medium text-emerald-400 flex items-center space-x-1 mt-0.5">
                        <span>Active Salt:</span>
                        <span className="text-slate-200">{med.activeSalt}</span>
                      </p>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700 shrink-0">
                      Rx #{idx + 1}
                    </span>
                  </div>

                  {med.purpose && (
                    <div className="text-xs text-slate-400 flex items-center space-x-1.5">
                      <Tag className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{med.purpose}</span>
                    </div>
                  )}
                </div>

                {/* Visual Sun & Moon Dosage Badges: Morning / Afternoon / Night */}
                <div className="bg-[#090D16]/70 border border-slate-800/80 rounded-xl p-3">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                    Daily Timing Schedule (روزانہ کا شیڈول)
                  </span>

                  <div className="grid grid-cols-3 gap-2">
                    {/* Morning */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.morning
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 ring-1 ring-amber-500/20'
                          : 'bg-slate-900/40 border-slate-800 text-slate-600'
                      }`}
                    >
                      <Sun className={`w-4 h-4 mb-1 ${med.morning ? 'text-amber-400' : 'text-slate-600'}`} />
                      <span className="text-[11px] font-bold">Subah</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.morning ? '1 Dose' : '—'}
                      </span>
                    </div>

                    {/* Afternoon */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.afternoon
                          ? 'bg-orange-500/15 border-orange-500/40 text-orange-300 ring-1 ring-orange-500/20'
                          : 'bg-slate-900/40 border-slate-800 text-slate-600'
                      }`}
                    >
                      <Sunset className={`w-4 h-4 mb-1 ${med.afternoon ? 'text-orange-400' : 'text-slate-600'}`} />
                      <span className="text-[11px] font-bold">Dopahar</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.afternoon ? '1 Dose' : '—'}
                      </span>
                    </div>

                    {/* Night */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.night
                          ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300 ring-1 ring-indigo-500/20'
                          : 'bg-slate-900/40 border-slate-800 text-slate-600'
                      }`}
                    >
                      <Moon className={`w-4 h-4 mb-1 ${med.night ? 'text-indigo-400' : 'text-slate-600'}`} />
                      <span className="text-[11px] font-bold">Raat</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.night ? '1 Dose' : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Meal Instruction & Duration */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {/* Food Instruction Badge */}
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-teal-950/40 border border-teal-500/30 text-teal-300 font-medium">
                    <Utensils className="w-3.5 h-3.5 text-teal-400" />
                    <span>{med.foodInstruction || 'Baad-az-taam (After meals)'}</span>
                  </div>

                  {/* Duration Badge */}
                  {med.duration && (
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono tabular-nums text-xs">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{med.duration}</span>
                    </div>
                  )}
                </div>

                {/* Pakistani Generic Salt Alternative & Price Badge */}
                {med.pakistaniGenericAlternative && (
                  <div className="pt-2 border-t border-slate-800">
                    <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start space-x-2">
                      <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-emerald-300 block">
                          Affordable Pakistani Generic Alternative:
                        </span>
                        <span className="text-slate-200 mt-0.5 block leading-relaxed font-mono tabular-nums text-[11px] sm:text-xs">
                          {med.pakistaniGenericAlternative}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: ABNORMAL LAB CARDS (When Lab Report) */}
      {isLabReport && abnormalLabs && abnormalLabs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FlaskConical className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                Abnormal Laboratory Findings ({abnormalLabs.length})
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Biomarkers outside standard clinical reference ranges
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {abnormalLabs.map((lab, index) => {
              const isHigh = lab.status === 'High';
              return (
                <div
                  key={index}
                  className={`p-5 rounded-2xl border transition-all ${
                    isHigh
                      ? 'bg-rose-950/30 border-rose-500/40 shadow-lg shadow-rose-950/30'
                      : 'bg-amber-950/30 border-amber-500/40 shadow-lg shadow-amber-950/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white">
                        {lab.testName}
                      </h4>
                      <p className="text-xs font-mono tabular-nums font-semibold text-slate-300 mt-0.5">
                        Value: {lab.value}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide shrink-0 ${
                        isHigh
                          ? 'bg-rose-500 text-white'
                          : 'bg-amber-500 text-slate-950'
                      }`}
                    >
                      {isHigh ? (
                        <>
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>HIGH</span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-3.5 h-3.5" />
                          <span>LOW</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Clinical Meaning */}
                  <div className="mt-3 p-3 rounded-xl bg-[#090D16]/60 border border-slate-800">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Clinical Meaning (طبی تشریح):
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {lab.meaning}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
