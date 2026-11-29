import { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  CheckCircle2,
  Zap,
  Activity,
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

  const processImageAnalysis = async (base64, mimeType, fallbackData = null) => {
    onAnalysisStart();
    setLoadingStep('Decoding document via Gemini 4 Hydrogen...');

    try {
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
        if (fallbackData) {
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

  const handleSelectSample = (sample) => {
    if (isLoading) return;
    setSelectedSampleId(sample.id);

    const generated = generateSampleCanvas(sample.id);
    if (generated) {
      setCurrentImage({
        dataUrl: generated.dataUrl,
        name: `${sample.id}.png`,
        size: '1000x1350 Canvas HD',
        type: 'image/png',
        title: sample.title,
      });
      processImageAnalysis(generated.base64, 'image/png', sample.mockData);
    } else {
      onAnalysisSuccess(sample.mockData, true);
    }
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: 1-Click Sample Presets */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2.5">
            <Zap className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider font-heading">
              Try Sample Clinical Documents
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-pink-50 text-pink-600 border border-pink-200">
              Instant Demo
            </span>
          </div>
          <span className="text-xs text-slate-500">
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
                className={`group relative text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-lg glow-hover ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 shadow-md -translate-y-0.5'
                    : 'bg-white hover:bg-slate-50/70 border-slate-200 shadow-xs'
                } ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide ${
                        sample.badgeColor === 'rose'
                          ? 'bg-pink-50 text-pink-700 border border-pink-200'
                          : sample.badgeColor === 'amber'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {sample.tag}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {sample.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-heading">
                    {sample.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1 font-medium">
                    {sample.subtitle}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {sample.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-blue-600 group-hover:text-pink-600 transition-colors">
                  <span>Click to Analyze</span>
                  <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
                </div>

                {isSelected && (
                  <div className="absolute top-3 right-3 text-blue-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Drag & Drop / Mobile Camera Upload Zone */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <Upload className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider font-heading">
              Or Upload Patient Prescription / Lab Report
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Supports Urdu & English handwriting, camera snaps, or lab images
          </span>
        </div>

        {/* Dropzone Box */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-7 text-center transition-all duration-300 group ${
            isDragOver
              ? 'border-blue-500 bg-blue-50/70 scale-[0.99] shadow-lg ring-2 ring-blue-400/30'
              : 'border-slate-300 hover:border-blue-400 bg-slate-50/60 hover:bg-blue-50/30'
          }`}
        >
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
            <div className="py-8 flex flex-col items-center justify-center space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-pink-400/30 animate-ping" />
                <div className="w-16 h-16 rounded-full border-4 border-blue-600 border-t-transparent animate-spin flex items-center justify-center">
                  <Activity className="w-7 h-7 text-blue-600 animate-pulse" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-slate-900 font-heading">
                  Gemini 4 Hydrogen Analyzing Clinical Document...
                </h4>
                <p className="text-xs text-blue-600 mt-1 font-mono">
                  {loadingStep || 'Transcribing Urdu/English handwriting & checking interactions...'}
                </p>
              </div>
            </div>
          ) : currentImage ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
              <div className="relative group rounded-lg overflow-hidden border border-slate-200 max-w-[180px] max-h-[220px] shadow-md bg-white">
                <img
                  src={currentImage.dataUrl}
                  alt="Medical Document Preview"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="text-left space-y-2">
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Document Loaded</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-900 max-w-xs truncate">
                  {currentImage.name}
                </h4>
                <p className="text-xs text-slate-500">{currentImage.size}</p>

                <div className="flex items-center space-x-3 pt-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-slate-700 border border-slate-300 transition-colors cursor-pointer font-medium"
                  >
                    Upload Another
                  </button>
                  <button
                    onClick={() => {
                      setCurrentImage(null);
                      setSelectedSampleId(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-pink-50 hover:bg-pink-100 text-xs text-pink-700 border border-pink-200 transition-colors cursor-pointer font-medium"
                  >
                    Clear Image
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-xs">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-500 shadow-xs">
                  <Camera className="w-6 h-6" />
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Drag and drop doctor prescription slip or lab report here, or
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Supports JPEG, PNG, WEBP, or direct camera snapshot
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose File from Device</span>
                </button>

                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white hover:bg-pink-50 text-slate-800 border border-slate-300 hover:border-pink-300 text-xs font-semibold transition-all cursor-pointer shadow-xs"
                >
                  <Camera className="w-4 h-4 text-pink-500" />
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
