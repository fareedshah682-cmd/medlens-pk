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
  Sparkles,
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
      {/* SECTION 1: MEDICINE DOSING SCHEDULE & GENERIC SAVINGS */}
      {medicines && medicines.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Pill className="w-5 h-5 text-blue-600" />
              <h3 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider font-heading">
                Prescribed Medicines &amp; Dosing Schedule ({medicines.length})
              </h3>
            </div>
            <span className="text-xs text-slate-500 hidden sm:inline-block">
              Parsed from doctor handwriting &amp; frequency notation (1+0+1, etc.)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {medicines.map((med, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                {/* Card Top: Brand Name, Active Salt & Purpose */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-heading">
                        {med.brandName}
                      </h4>
                      <p className="text-xs font-medium text-blue-600 flex items-center space-x-1 mt-0.5">
                        <span>Active Salt:</span>
                        <span className="text-slate-700 font-semibold">{med.activeSalt}</span>
                      </p>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200 shrink-0 font-mono">
                      Rx #{idx + 1}
                    </span>
                  </div>

                  {med.purpose && (
                    <div className="text-xs text-slate-600 flex items-center space-x-1.5">
                      <Tag className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                      <span>{med.purpose}</span>
                    </div>
                  )}
                </div>

                {/* Visual Sun & Moon Dosage Badges */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                    Daily Timing Schedule (روزانہ کا شیڈول)
                  </span>

                  <div className="grid grid-cols-3 gap-2">
                    {/* Morning */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.morning
                          ? 'bg-amber-50 border-amber-300 text-amber-800 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Sun className={`w-4 h-4 mb-1 ${med.morning ? 'text-amber-500' : 'text-slate-300'}`} />
                      <span className="text-[11px] font-bold">Subah</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.morning ? '1 Dose' : '—'}
                      </span>
                    </div>

                    {/* Afternoon */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.afternoon
                          ? 'bg-pink-50 border-pink-300 text-pink-800 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Sunset className={`w-4 h-4 mb-1 ${med.afternoon ? 'text-pink-500' : 'text-slate-300'}`} />
                      <span className="text-[11px] font-bold">Dopahar</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.afternoon ? '1 Dose' : '—'}
                      </span>
                    </div>

                    {/* Night */}
                    <div
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                        med.night
                          ? 'bg-blue-50 border-blue-300 text-blue-800 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Moon className={`w-4 h-4 mb-1 ${med.night ? 'text-blue-600' : 'text-slate-300'}`} />
                      <span className="text-[11px] font-bold">Raat</span>
                      <span className="text-[9px] uppercase font-mono tabular-nums">
                        {med.night ? '1 Dose' : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Meal Instruction & Duration */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-medium">
                    <Utensils className="w-3.5 h-3.5 text-blue-600" />
                    <span>{med.foodInstruction || 'Baad-az-taam (After meals)'}</span>
                  </div>

                  {med.duration && (
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-mono tabular-nums text-xs">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{med.duration}</span>
                    </div>
                  )}
                </div>

                {/* Pakistani Generic Salt Alternative */}
                {med.pakistaniGenericAlternative && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-pink-50 border border-blue-200/80 flex items-start space-x-2">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">
                          Affordable Pakistani Generic Alternative:
                        </span>
                        <span className="text-slate-700 mt-0.5 block leading-relaxed font-mono tabular-nums text-[11px] sm:text-xs">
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

      {/* SECTION 2: ABNORMAL LAB CARDS */}
      {isLabReport && abnormalLabs && abnormalLabs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FlaskConical className="w-5 h-5 text-pink-600" />
              <h3 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider font-heading">
                Abnormal Laboratory Findings ({abnormalLabs.length})
              </h3>
            </div>
            <span className="text-xs text-slate-500">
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
                      ? 'bg-rose-50/70 border-rose-200 shadow-sm'
                      : 'bg-amber-50/70 border-amber-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 font-heading">
                        {lab.testName}
                      </h4>
                      <p className="text-xs font-mono tabular-nums font-semibold text-slate-700 mt-0.5">
                        Value: {lab.value}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide shrink-0 ${
                        isHigh
                          ? 'bg-rose-600 text-white'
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

                  <div className="mt-3 p-3 rounded-xl bg-white border border-slate-200/80">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      Clinical Meaning (طبی تشریح):
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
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
