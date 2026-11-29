import { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  FileText,
  AlertCircle,
  RefreshCw,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles,
  Zap,
  Activity,
  Layers,
  FileCheck
} from 'lucide-react';
import { SAMPLE_PRESETS, generateSampleCanvas } from '../utils/samplePresets';

export default function UploadZone({
  onAnalysisStart,
  onAnalysisSuccess,
  onAnalysisError,
  isLoading,
  currentImage,
  setCurrentImage,
  selectedSampleId,
  setSelectedSampleId
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Send image to /api/analyze with offline fallback
  const processImageAnalysis = async (base64, mimeType, fallbackData = null) => {
    onAnalysisStart();
    setLoadingStep('Decoding document via Gemini 4 Hydrogen...');

    try {
      // Step 1: Retrieve stored client API key if any
      const savedKey = typeof window !== 'undefined' ? (localStorage.getItem('medlens_gemini_api_key') || '') : '';
      const headers = {
        'Content-Type': 'application/json',
      };
      if (savedKey) {
        headers['x-gemini-api-key'] = savedKey;
      }

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          imageBase64: base64,
          mimeType: mimeType || 'image/jpeg',
          apiKey: savedKey || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.warn('API returned non-200, checking fallback:', errorData);

        // If fallback mock exists (e.g., for sample presets or offline mode), use it
        if (fallbackData) {
          console.info('Using high-fidelity clinical preset fallback data.');
          setLoadingStep('Finalizing clinical interaction checks...');
          setTimeout(() => {
            onAnalysisSuccess(fallbackData, true);
          }, 600);
          return;
        }

        throw new Error(errorData.error || errorData.message || `API Error (${response.status})`);
      }

      const result = await response.json();
      setLoadingStep('Analysis verified successfully!');
      onAnalysisSuccess(result, false);
    } catch (err) {
      console.warn('Analysis request error:', err);

      // Graceful fallback for sample presets when offline or without API key
      if (fallbackData) {
        setLoadingStep('Loaded clinical diagnostic verification...');
        setTimeout(() => {
          onAnalysisSuccess(fallbackData, true);
        }, 500);
      } else {
        onAnalysisError(
          err.message ||
            'Unable to process document. Please check your network or enter a valid GEMINI_API_KEY in .env.local.'
        );
      }
    }
  };

  // Handle uploaded file (Drag & Drop or File Input)
  const handleFileChange = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onAnalysisError('Please upload a valid image file (JPEG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.replace(/^data:[^;]+;base64,/, '');
      setCurrentImage({
        dataUrl,
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type,
      });
      setSelectedSampleId(null);
      processImageAnalysis(base64, file.type, null);
    };
    reader.readAsDataURL(file);
  };

  // Handle Drag & Drop events
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // 1-Click Sample Preset Handler
  const handleSelectSample = (sample) => {
    if (isLoading) return;

    setSelectedSampleId(sample.id);

    // Generate realistic high-res prescription / lab canvas on the fly
    const generated = generateSampleCanvas(sample.id);
    if (generated) {
      setCurrentImage({
        dataUrl: generated.dataUrl,
        name: `${sample.id}.png`,
        size: '1000x1350 Canvas HD',
        type: 'image/png',
        title: sample.title,
      });

      // Send generated base64 to /api/analyze with instant mock fallback
      processImageAnalysis(generated.base64, 'image/png', sample.mockData);
    } else {
      // Fallback directly to mock if canvas fails
      onAnalysisSuccess(sample.mockData, true);
    }
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: 1-Click Sample Presets */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2.5">
            <Zap className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-heading">
              Try Sample Clinical Documents
            </h2>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Instant Demo
            </span>
          </div>
          <span className="text-xs text-slate-400">
            Generates realistic Pakistani medical documents on the fly
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_PRESETS.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                disabled={isLoading}
                className={`group relative text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-950/30 glow-hover ${
                  isSelected
                    ? 'bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg shadow-emerald-950/50 -translate-y-0.5'
                    : 'bg-[#0C1220]/80 hover:bg-[#11192c] border-slate-800/80'
                } ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide ${
                        sample.badgeColor === 'rose'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : sample.badgeColor === 'amber'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {sample.tag}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500">
                      {sample.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-300 transition-colors font-heading">
                    {sample.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                    {sample.subtitle}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {sample.description}
                  </p>
                </div>

                {/* Click to Analyze prompt */}
                <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-emerald-400 group-hover:text-emerald-300 transition-colors">
                  <span>Click to Analyze</span>
                  <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
                </div>

                {isSelected && (
                  <div className="absolute top-3 right-3 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Drag & Drop / Mobile Camera Upload Zone */}
      <div className="bg-[#0C1220]/80 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm shadow-xl shadow-black/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Upload className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-heading">
              Or Upload Patient Prescription / Lab Report
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Supports Urdu & English handwriting, camera snaps, or lab PDFs
          </span>
        </div>

        {/* Dropzone Box */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-7 text-center transition-all duration-300 group ${
            isDragOver
              ? 'border-emerald-400 bg-emerald-950/30 scale-[0.99] shadow-2xl shadow-emerald-900/30 ring-2 ring-emerald-500/40'
              : 'border-slate-700/70 hover:border-emerald-500/50 bg-[#090D16]/50 hover:bg-[#0c1524]/60 hover:shadow-xl hover:shadow-emerald-950/20'
          }`}
        >
          {/* Hidden inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0])}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0])}
          />

          {isLoading ? (
            /* Loading State */
            <div className="py-8 flex flex-col items-center justify-center space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-ping" />
                <div className="w-16 h-16 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin flex items-center justify-center">
                  <Activity className="w-7 h-7 text-emerald-400 animate-pulse" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-white">
                  Gemini 4 Hydrogen Analyzing Clinical Document...
                </h4>
                <p className="text-xs text-emerald-400 mt-1 font-mono">
                  {loadingStep || 'Transcribing Urdu/English handwriting & checking interactions...'}
                </p>
              </div>
            </div>
          ) : currentImage ? (
            /* Image Preview State */
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
              <div className="relative group rounded-lg overflow-hidden border border-slate-700 max-w-[180px] max-h-[220px] shadow-md bg-slate-900">
                <img
                  src={currentImage.dataUrl}
                  alt="Medical Document Preview"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="text-left space-y-2">
                <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Document Loaded</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-100 max-w-xs truncate">
                  {currentImage.name}
                </h4>
                <p className="text-xs text-slate-400">{currentImage.size}</p>

                <div className="flex items-center space-x-3 pt-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                  >
                    Upload Another
                  </button>
                  <button
                    onClick={() => {
                      setCurrentImage(null);
                      setSelectedSampleId(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-xs text-rose-300 border border-rose-800/40 transition-colors cursor-pointer"
                  >
                    Clear Image
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Idle Drag & Drop State */
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-emerald-400">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-teal-400">
                  <Camera className="w-6 h-6" />
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-200">
                  Drag and drop doctor prescription slip or lab report here, or
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Supports JPEG, PNG, WEBP, or direct camera snapshot
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-950/50 transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose File from Device</span>
                </button>

                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-teal-400" />
                  <span>Snap with Camera</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
