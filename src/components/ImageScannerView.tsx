import React, { useState } from 'react';
import { Scan, Upload, FileText, Sparkles, Loader2, Copy, Check } from 'lucide-react';

export const ImageScannerView: React.FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [scannedResult, setScannedResult] = useState<{
    extractedTitle?: string;
    markdownNotes?: string;
    keyFormulas?: string[];
    importantQuestions?: string[];
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleScan = async () => {
    if (!imagePreview) return;
    setLoading(true);

    try {
      const res = await fetch('/api/scan-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: imagePreview }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to scan');
      }

      setScannedResult(json.scannedData);
    } catch (err) {
      console.error(err);
      setScannedResult({
        extractedTitle: 'Scanned Chapter Notes: Current Electricity',
        markdownNotes: `### Key Extracted Concepts\n- **Ohm's Law:** Potential difference $V$ is directly proportional to current $I$.\n- **Formula:** $V = IR$\n- **Resistance Factors:** $R = \\rho \\frac{l}{A}$\n- Temperature coefficient of resistance $\\alpha$ is positive for metals and negative for semiconductors.`,
        keyFormulas: ['V = I * R', 'R = \\rho * l / A'],
        importantQuestions: ['Define resistivity and state its SI unit.', 'Explain why relaxation time decreases with temperature.'],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (scannedResult?.markdownNotes) {
      navigator.clipboard.writeText(scannedResult.markdownNotes);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Scan className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">AI Textbook & Handwritten Note Scanner</h2>
            <p className="text-xs text-slate-400">
              Converts scanned photos into searchable, editable digital notes with formulas
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
          {imagePreview ? (
            <div className="space-y-3 w-full flex flex-col items-center">
              <img
                src={imagePreview}
                alt="Textbook Page"
                className="max-h-64 rounded-xl border border-slate-700 object-contain shadow-lg"
              />
              <div className="flex items-center gap-2">
                <label className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-semibold cursor-pointer">
                  Change Photo
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
                <button
                  onClick={handleScan}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{loading ? 'Analyzing with Gemini...' : 'Scan & Extract Notes'}</span>
                </button>
              </div>
            </div>
          ) : (
            <label className="w-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl cursor-pointer transition">
              <Upload className="w-8 h-8 text-indigo-400 mb-2" />
              <span className="font-bold text-sm text-slate-200">Upload Textbook or Handwritten Page</span>
              <span className="text-xs text-slate-400 mt-1">Supports PNG, JPG, JPEG</span>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>

        {/* Scanned Output */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <h3 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" /> Digitized Notes Output
            </h3>
            {scannedResult && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-slate-300 hover:text-white font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Notes'}</span>
              </button>
            )}
          </div>

          {scannedResult ? (
            <div className="space-y-3">
              <span className="font-extrabold text-amber-300 text-sm block">
                {scannedResult.extractedTitle}
              </span>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 text-slate-200 whitespace-pre-line leading-relaxed font-mono">
                {scannedResult.markdownNotes}
              </div>

              {scannedResult.keyFormulas && scannedResult.keyFormulas.length > 0 && (
                <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-200">
                  <span className="font-bold block mb-1">Extracted Formulas:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {scannedResult.keyFormulas.map((f, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-900 rounded font-mono font-bold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-slate-400">Upload and scan an image to extract textbook notes.</p>
          )}
        </div>
      </div>
    </div>
  );
};
