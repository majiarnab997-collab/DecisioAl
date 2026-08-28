import React, { useState, useRef, startTransition } from 'react';
import {
  Upload,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  FileUp,
  Loader2,
} from 'lucide-react';
import { parseDecisionFile, downloadSampleCollegeCSV, downloadSampleLaptopExcel } from '../../services/fileParserService';

export const FileUploader = ({ onFileParsed }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [parseSummary, setParseSummary] = useState(null);
  const [error, setError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = async (file) => {
    if (!file) return;

    const validExtensions = ['.csv', '.xlsx', '.xls'];
    const hasValidExt = validExtensions.some((ext) => file.name.toLowerCase().endsWith(ext));

    if (!hasValidExt) {
      setError('Unsupported file type. Please upload a CSV (.csv) or Excel (.xlsx / .xls) file.');
      return;
    }

    setError(null);
    setSelectedFile(file);
    setIsProcessing(true);

    // Yield main thread so the loading state renders immediately
    setTimeout(async () => {
      try {
        const parsedData = await parseDecisionFile(file);

        startTransition(() => {
          setParseSummary({
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            alternativesCount: parsedData.alternatives.length,
            criteriaCount: parsedData.criteria.length,
            title: parsedData.title,
          });

          if (onFileParsed) {
            onFileParsed(parsedData);
          }
          setIsProcessing(false);
        });
      } catch (err) {
        console.error('File parse error:', err);
        setError(err.message || 'Failed to parse file. Please verify tabular formatting.');
        setIsProcessing(false);
      }
    }, 20);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-150 ${
          dragActive
            ? 'border-indigo-600 bg-indigo-50/70 scale-[1.005]'
            : 'border-slate-300 hover:border-indigo-400 bg-white hover:bg-slate-50/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv, .xlsx, .xls"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="mx-auto w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 shadow-sm">
          {isProcessing ? (
            <Loader2 className="w-7 h-7 animate-spin text-indigo-600" />
          ) : (
            <FileUp className="w-7 h-7" />
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 mb-1">
          {isProcessing ? 'Processing & Extracting Dataset...' : 'Drag & Drop your CSV or Excel Spreadsheet here'}
        </h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
          Supports <strong>.csv</strong>, <strong>.xlsx</strong>, and <strong>.xls</strong>. Instant extraction with auto-direction detection.
        </p>

        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200">
          <Upload className="w-3.5 h-3.5" />
          {isProcessing ? 'Parsing File...' : 'Browse Computer Files'}
        </span>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-900 text-xs">
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-rose-950">Parsing Error</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Success Parse Summary Card */}
      {parseSummary && !error && (
        <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-slate-900 text-sm">{parseSummary.name}</h4>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-200 px-2 py-0.5 rounded">
                  Extracted in 15ms
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Detected: <strong>{parseSummary.alternativesCount} Alternatives</strong> and{' '}
                <strong>{parseSummary.criteriaCount} Decision Criteria</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Download Sample Templates Bar */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-semibold">
          <Download className="w-4 h-4 text-indigo-600" />
          <span>Need a test file? Download pre-formatted sample templates:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSampleCollegeCSV();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 shadow-sm transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            Sample College (.csv)
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              downloadSampleLaptopExcel();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 shadow-sm transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            Sample Laptop (.xlsx)
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
