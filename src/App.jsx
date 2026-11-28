import { Activity, FileText, Pill, ShieldCheck, Sparkles } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">MedLens<span className="text-emerald-600">.pk</span></span>
              <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200">
                AI Health Decoder
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Powered by Gemini 2.5 Flash</span>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12 flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-6 border border-emerald-200">
          <ShieldCheck className="w-4 h-4" />
          <span>GDGoC Problem to Product 2026</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl">
          Decode Medical Prescriptions & Lab Reports with Precision
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl">
          Multimodal AI prescription, lab report, and drug-interaction decoder tailored for patients across Pakistan.
        </p>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-4xl text-left">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Prescription OCR</h2>
            <p className="mt-2 text-sm text-slate-600">
              Accurately transcribe handwritten and printed doctor prescriptions in Urdu and English.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Lab Report Analysis</h2>
            <p className="mt-2 text-sm text-slate-600">
              Break down complex clinical biomarkers and lab results into understandable health insights.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <Pill className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Drug Interactions</h2>
            <p className="mt-2 text-sm text-slate-600">
              Cross-check active ingredients and generic medicines available in Pakistan to ensure safety.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        MedLens PK &copy; 2026. Built with React, Vite, Tailwind CSS & Gemini 2.5 Flash.
      </footer>
    </div>
  )
}
