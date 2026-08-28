import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { Badge } from '../components/common/Card';
import DecisionMatrix from '../components/decision/DecisionMatrix';
import FileUploader from '../components/decision/FileUploader';
import { useToast } from '../context/ToastContext';
import decisionService from '../services/decisionService';
import {
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  School,
  Laptop,
  Upload,
  FileSpreadsheet,
  FileText,
  Sliders,
  HelpCircle,
  Scale,
  ArrowUpRight,
  ArrowDownRight,
  RotateCcw,
  Layers,
} from 'lucide-react';

const CATEGORIES = [
  { value: 'Education', label: 'Education (Colleges, Degrees, Courses)' },
  { value: 'Technology', label: 'Technology (Laptops, Cloud Stack, Hardware)' },
  { value: 'Career', label: 'Career (Job Offers, Roles, Relocations)' },
  { value: 'Business', label: 'Business (Vendors, Strategic Investments)' },
  { value: 'Product', label: 'Product (Features, Roadmaps, Pricing)' },
  { value: 'Finance', label: 'Finance (Investments, Capital Allocation)' },
  { value: 'Personal', label: 'Personal (Housing, Vehicles, Life Decisions)' },
];

export const NewDecisionPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Mode: 'wizard' vs 'upload'
  const [creationMode, setCreationMode] = useState('upload'); // Default to file upload for quick analysis
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [decisionInfo, setDecisionInfo] = useState({
    title: '',
    category: 'Education',
    objective: '',
    description: '',
  });

  const [alternatives, setAlternatives] = useState([
    { id: 'alt_1', name: '', description: '' },
    { id: 'alt_2', name: '', description: '' },
  ]);

  const [criteria, setCriteria] = useState([
    { id: 'crit_1', name: 'Quality / Performance', description: 'Overall effectiveness', weight: 50, direction: 'higher' },
    { id: 'crit_2', name: 'Cost / Price', description: 'Total financial expenditure', weight: 50, direction: 'lower' },
  ]);

  // Matrix values: map of altId -> { critId: number }
  const [matrixValues, setMatrixValues] = useState({});

  // File Upload State
  const [uploadedData, setUploadedData] = useState(null);

  // -------------------------------------------------------------
  // Preset Loaders
  // -------------------------------------------------------------
  const loadCollegePreset = () => {
    setDecisionInfo({
      title: 'Choosing the Best College for CSE',
      category: 'Education',
      objective: 'Select the university offering the best balance of placement, cost, curriculum, AI opportunities, and career growth.',
      description: 'Multi-criteria comparison for undergraduate/graduate Computer Science Engineering admissions.',
    });

    const presetAlts = [
      { id: 'alt_1', name: 'Stanford University', description: 'Silicon Valley tech ecosystem and venture access' },
      { id: 'alt_2', name: 'UC Berkeley', description: 'Elite public institution with world-class faculty' },
      { id: 'alt_3', name: 'Carnegie Mellon University', description: 'Global leader in Computer Science and pure AI' },
      { id: 'alt_4', name: 'University of Washington', description: 'Paul G. Allen School with deep Amazon & MS ties' },
      { id: 'alt_5', name: 'MIT', description: 'World-renowned research powerhouse in computing & math' },
    ];
    setAlternatives(presetAlts);

    const presetCrits = [
      { id: 'placement', name: 'Placement & Career Outcomes', description: 'Average compensation & tier-1 hiring rate', weight: 20, direction: 'higher' },
      { id: 'fees', name: 'Annual Tuition & Fees (USD)', description: 'Total annual cost of attendance (Lower is better)', weight: 15, direction: 'lower' },
      { id: 'curriculum', name: 'Curriculum & Faculty Depth', description: 'Course rigor and professor citation index', weight: 15, direction: 'higher' },
      { id: 'location', name: 'Tech Hub Proximity & Livability', description: 'Access to software hubs and networking', weight: 10, direction: 'higher' },
      { id: 'ranking', name: 'Global Academic Reputation', description: 'Global CS ranking index', weight: 10, direction: 'higher' },
      { id: 'internship', name: 'Internship & Co-Op Access', description: 'On-campus recruiting pipeline', weight: 10, direction: 'higher' },
      { id: 'aiml', name: 'AI/ML Specialized Labs', description: 'Dedicated AI clusters and research centers', weight: 10, direction: 'higher' },
      { id: 'facilities', name: 'Campus Facilities & Compute', description: 'Labs, libraries, and maker facilities', weight: 10, direction: 'higher' },
    ];
    setCriteria(presetCrits);

    const presetMatrix = {
      alt_1: { placement: 98, fees: 82000, curriculum: 96, location: 95, ranking: 99, internship: 98, aiml: 97, facilities: 95 },
      alt_2: { placement: 96, fees: 52000, curriculum: 97, location: 92, ranking: 97, internship: 96, aiml: 96, facilities: 88 },
      alt_3: { placement: 97, fees: 80000, curriculum: 99, location: 75, ranking: 98, internship: 95, aiml: 99, facilities: 92 },
      alt_4: { placement: 93, fees: 48000, curriculum: 91, location: 88, ranking: 92, internship: 94, aiml: 92, facilities: 90 },
      alt_5: { placement: 99, fees: 84000, curriculum: 98, location: 85, ranking: 100, internship: 97, aiml: 98, facilities: 96 },
    };
    setMatrixValues(presetMatrix);
    setCreationMode('wizard');

    showToast('Loaded "Choosing the Best College for CSE" preset!', 'success');
  };

  const loadLaptopPreset = () => {
    setDecisionInfo({
      title: 'Selecting the Best Engineering Laptop',
      category: 'Technology',
      objective: 'Choose an optimal engineering laptop for AI development, coding, battery life, and portability.',
      description: 'Comparison of developer laptops for high performance workflows.',
    });

    setAlternatives([
      { id: 'alt_1', name: 'MacBook Pro 16" (M3 Max)', description: 'Apple Silicon, 36GB RAM, high efficiency' },
      { id: 'alt_2', name: 'Dell XPS 16 (RTX 4070)', description: 'Intel Core Ultra, discrete Nvidia GPU' },
      { id: 'alt_3', name: 'ThinkPad P1 Gen 6', description: 'Rugged engineering workstation, Linux ready' },
    ]);

    setCriteria([
      { id: 'perf', name: 'CPU & AI Performance', description: 'Compile speed and local LLM execution', weight: 30, direction: 'higher' },
      { id: 'price', name: 'Price (USD)', description: 'Retail hardware cost (Lower is better)', weight: 25, direction: 'lower' },
      { id: 'battery', name: 'Battery Endurance (Hours)', description: 'Real-world developer battery life', weight: 25, direction: 'higher' },
      { id: 'display', name: 'Display & Build Quality', description: 'Screen color accuracy and keyboard feel', weight: 20, direction: 'higher' },
    ]);

    setMatrixValues({
      alt_1: { perf: 96, price: 3499, battery: 18, display: 98 },
      alt_2: { perf: 91, price: 2799, battery: 9, display: 92 },
      alt_3: { perf: 89, price: 2499, battery: 11, display: 88 },
    });
    setCreationMode('wizard');

    showToast('Loaded "Engineering Laptop" preset!', 'info');
  };

  // -------------------------------------------------------------
  // File Upload Ingestion Handler
  // -------------------------------------------------------------
  const handleFileParsed = (parsed) => {
    setUploadedData(parsed);
    setDecisionInfo({
      title: parsed.title,
      category: parsed.category,
      objective: parsed.objective,
      description: parsed.description,
    });
    setAlternatives(parsed.alternatives);
    setCriteria(parsed.criteria);
    setMatrixValues(parsed.matrixValues);
    showToast(`Parsed ${parsed.alternatives.length} alternatives and ${parsed.criteria.length} criteria from file!`, 'success');
  };

  // -------------------------------------------------------------
  // Validation Helpers
  // -------------------------------------------------------------
  const totalWeight = criteria.reduce((sum, c) => sum + Number(c.weight || 0), 0);
  const isValidWeight = Math.abs(totalWeight - 100) < 0.5;

  const handleAutoBalanceWeights = () => {
    if (criteria.length === 0) return;
    const currentSum = criteria.reduce((sum, c) => sum + Number(c.weight || 0), 0) || 1;
    let running = 0;
    const balanced = criteria.map((c, i) => {
      if (i === criteria.length - 1) {
        return { ...c, weight: Math.max(0, 100 - running) };
      }
      const w = Math.round((c.weight / currentSum) * 100);
      running += w;
      return { ...c, weight: w };
    });
    setCriteria(balanced);
    showToast('Criteria weights auto-balanced to 100%', 'info');
  };

  // Step 2 Alternatives Handlers
  const addAlternative = () => {
    if (alternatives.length >= 10) {
      showToast('Maximum 10 alternatives supported', 'warning');
      return;
    }
    const newId = `alt_${Date.now()}`;
    setAlternatives([...alternatives, { id: newId, name: '', description: '' }]);
  };

  const removeAlternative = (id) => {
    if (alternatives.length <= 2) {
      showToast('At least 2 alternatives are required', 'warning');
      return;
    }
    setAlternatives(alternatives.filter((a) => a.id !== id));
  };

  const updateAlternative = (id, field, val) => {
    setAlternatives(
      alternatives.map((a) => (a.id === id ? { ...a, [field]: val } : a))
    );
  };

  // Step 3 Criteria Handlers
  const addCriterion = () => {
    const newId = `crit_${Date.now()}`;
    setCriteria([
      ...criteria,
      { id: newId, name: '', description: '', weight: 10, direction: 'higher' },
    ]);
  };

  const removeCriterion = (id) => {
    if (criteria.length <= 1) {
      showToast('At least 1 criterion is required', 'warning');
      return;
    }
    setCriteria(criteria.filter((c) => c.id !== id));
  };

  const updateCriterion = (id, field, val) => {
    setCriteria(
      criteria.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  // Step 4 Matrix Handlers
  const handleMatrixChange = (altId, critId, val) => {
    setMatrixValues((prev) => ({
      ...prev,
      [altId]: {
        ...(prev[altId] || {}),
        [critId]: val,
      },
    }));
  };

  // Wizard Navigation
  const nextStep = () => {
    if (step === 1) {
      if (!decisionInfo.title.trim() || !decisionInfo.objective.trim()) {
        showToast('Please provide a decision title and clear objective', 'error');
        return;
      }
    } else if (step === 2) {
      const emptyAlts = alternatives.some((a) => !a.name.trim());
      if (emptyAlts) {
        showToast('Please give a name to all alternatives', 'error');
        return;
      }
    } else if (step === 3) {
      const emptyCrits = criteria.some((c) => !c.name.trim());
      if (emptyCrits) {
        showToast('Please provide a name for all criteria', 'error');
        return;
      }
      if (!isValidWeight) {
        showToast(`Criteria weights sum to ${totalWeight}%. They must equal exactly 100%.`, 'error');
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  // -------------------------------------------------------------
  // Final Submission (Supports direct submission from file or wizard)
  // -------------------------------------------------------------
  const handleSubmitDecision = async () => {
    if (!decisionInfo.title.trim()) {
      showToast('Please specify a title for this decision model', 'error');
      return;
    }
    if (alternatives.length < 2) {
      showToast('Please include at least 2 alternatives', 'error');
      return;
    }
    if (criteria.length < 1) {
      showToast('Please include at least 1 criterion', 'error');
      return;
    }
    if (!isValidWeight) {
      handleAutoBalanceWeights();
    }

    setIsSubmitting(true);
    try {
      const formattedAlternatives = alternatives.map((alt) => ({
        id: alt.id,
        name: alt.name.trim(),
        description: alt.description.trim(),
        values: matrixValues[alt.id] || {},
      }));

      const formattedCriteria = criteria.map((crit) => ({
        id: crit.id,
        name: crit.name.trim(),
        description: crit.description.trim(),
        weight: Number(crit.weight),
        direction: crit.direction,
      }));

      const payload = {
        title: decisionInfo.title.trim(),
        description: decisionInfo.description.trim(),
        category: decisionInfo.category,
        objective: decisionInfo.objective.trim(),
        alternatives: formattedAlternatives,
        criteria: formattedCriteria,
      };

      const res = await decisionService.createDecision(payload);
      if (res.success && res.data) {
        const createdId = res.data._id;
        showToast('Decision intelligence model created instantly!', 'success');

        // Trigger asynchronous AI enrichment in background without blocking navigation
        decisionService.analyzeDecision(createdId).catch((err) => {
          console.warn('Background AI note:', err.message);
        });

        navigate(`/decisions/${createdId}/analysis`);
      }
    } catch (error) {
      console.error('Error creating decision:', error);
      const msg = error.response?.data?.message || error.response?.data?.errors?.[0]?.message || 'Failed to create decision';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Wizard Stepper Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> Decision Intelligence Creation Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Create or Upload Decision Model
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            Upload any CSV / Excel file for instant automated analysis, or build step-by-step with the interactive wizard.
          </p>
        </div>

        {/* Mode Selector Tabs (Upload vs Wizard) */}
        <div className="bg-slate-200/80 p-1 rounded-2xl flex max-w-md mx-auto text-xs font-bold shadow-inner">
          <button
            type="button"
            onClick={() => setCreationMode('upload')}
            className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
              creationMode === 'upload'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload CSV / Excel File
          </button>

          <button
            type="button"
            onClick={() => setCreationMode('wizard')}
            className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
              creationMode === 'wizard'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sliders className="w-4 h-4" />
            Manual 4-Step Wizard
          </button>
        </div>

        {/* ========================================================= */}
        {/* MODE 1: UPLOAD CSV / EXCEL FILE */}
        {/* ========================================================= */}
        {creationMode === 'upload' && (
          <div className="space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    Upload Spreadsheet & Auto-Analyze
                  </h3>
                  <p className="text-xs text-slate-500">
                    Upload any CSV or Excel file. Columns after the first will be converted to criteria with automatic direction detection.
                  </p>
                </div>
              </div>

              {/* File Uploader Component */}
              <FileUploader onFileParsed={handleFileParsed} />

              {/* If File is Parsed: Show Preview & Instant Analysis CTA */}
              {uploadedData && (
                <div className="space-y-6 pt-4 border-t border-slate-100 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Decision Title"
                      name="title"
                      value={decisionInfo.title}
                      onChange={(e) => setDecisionInfo({ ...decisionInfo, title: e.target.value })}
                      required
                    />

                    <Select
                      label="Category"
                      name="category"
                      value={decisionInfo.category}
                      onChange={(e) => setDecisionInfo({ ...decisionInfo, category: e.target.value })}
                      options={CATEGORIES}
                      required
                    />
                  </div>

                  {/* Parsed Matrix Preview */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                        Extracted Decision Matrix Preview
                      </h4>
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {alternatives.length} Alternatives × {criteria.length} Criteria
                      </span>
                    </div>

                    <DecisionMatrix
                      alternatives={alternatives}
                      criteria={criteria}
                      values={matrixValues}
                      onChange={handleMatrixChange}
                      readOnly={false}
                    />
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setCreationMode('wizard')}
                      className="text-xs font-semibold text-slate-600 hover:text-indigo-600 underline"
                    >
                      Want to fine-tune weights or criteria names? Switch to Step-by-Step Wizard →
                    </button>

                    <Button
                      variant="primary"
                      size="lg"
                      icon={Sparkles}
                      isLoading={isSubmitting}
                      onClick={handleSubmitDecision}
                      className="w-full sm:w-auto font-bold"
                    >
                      Instant AI & Math Analysis
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 2: STEP-BY-STEP WIZARD */}
        {/* ========================================================= */}
        {creationMode === 'wizard' && (
          <div className="space-y-6">
            {/* Stepper Progress Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between max-w-3xl mx-auto text-xs font-semibold">
                {[
                  { num: 1, label: 'Information' },
                  { num: 2, label: 'Alternatives' },
                  { num: 3, label: 'Criteria & Weights' },
                  { num: 4, label: 'Data Matrix' },
                ].map((s) => (
                  <div
                    key={s.num}
                    className={`flex items-center gap-2 cursor-pointer ${
                      step >= s.num ? 'text-indigo-600 font-bold' : 'text-slate-400'
                    }`}
                    onClick={() => {
                      if (step > s.num) setStep(s.num);
                    }}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                        step === s.num
                          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                          : step > s.num
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {step > s.num ? '✓' : s.num}
                    </div>
                    <span className="hidden sm:inline">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* STEP 1: Decision Information */}
            {step === 1 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
                {/* Presets Bar */}
                <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <School className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-indigo-950">Quick-Load Decision Presets</p>
                      <p className="text-[11px] text-slate-600">Pre-fill sample data for instant testing</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button variant="primary" size="sm" onClick={loadCollegePreset}>
                      Load College for CSE Preset (Primary)
                    </Button>
                    <Button variant="secondary" size="sm" onClick={loadLaptopPreset}>
                      Load Laptop Preset
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="Decision Title"
                    name="title"
                    placeholder="e.g. Choosing the Best College for CSE"
                    value={decisionInfo.title}
                    onChange={(e) => setDecisionInfo({ ...decisionInfo, title: e.target.value })}
                    required
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      label="Category"
                      name="category"
                      value={decisionInfo.category}
                      onChange={(e) => setDecisionInfo({ ...decisionInfo, category: e.target.value })}
                      options={CATEGORIES}
                      required
                    />

                    <Input
                      label="Primary Objective"
                      name="objective"
                      placeholder="e.g. Select optimal university balancing placement, cost, and AI labs."
                      value={decisionInfo.objective}
                      onChange={(e) => setDecisionInfo({ ...decisionInfo, objective: e.target.value })}
                      required
                    />
                  </div>

                  <div className="w-full">
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Context & Description (Optional)
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Add any relevant background constraints, personal preferences, or financial guidelines..."
                      value={decisionInfo.description}
                      onChange={(e) => setDecisionInfo({ ...decisionInfo, description: e.target.value })}
                      className="block w-full rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4 flex justify-end border-t border-slate-100">
                  <Button variant="primary" size="md" onClick={nextStep} icon={ArrowRight}>
                    Continue to Alternatives
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: Alternatives */}
            {step === 2 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Define Alternatives</h3>
                    <p className="text-xs text-slate-500">
                      Add 2 to 10 competing options to compare (e.g. Universities, Products, Job Offers).
                    </p>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                    {alternatives.length} / 10 Alternatives
                  </span>
                </div>

                <div className="space-y-3.5">
                  {alternatives.map((alt, index) => (
                    <div
                      key={alt.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row items-start sm:items-center gap-3.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-800 font-extrabold flex items-center justify-center text-xs flex-shrink-0">
                        #{index + 1}
                      </div>
                      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-5">
                          <input
                            type="text"
                            placeholder="Alternative Name (e.g. Stanford University)"
                            value={alt.name}
                            onChange={(e) => updateAlternative(alt.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                          />
                        </div>
                        <div className="sm:col-span-7">
                          <input
                            type="text"
                            placeholder="Short notes (e.g. Silicon Valley network)"
                            value={alt.description}
                            onChange={(e) => updateAlternative(alt.id, 'description', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-600 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => removeAlternative(alt.id)}
                        disabled={alternatives.length <= 2}
                        className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        title="Remove alternative"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Plus}
                    onClick={addAlternative}
                    disabled={alternatives.length >= 10}
                  >
                    Add Another Alternative
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="md" onClick={prevStep} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button variant="primary" size="md" onClick={nextStep} icon={ArrowRight}>
                      Continue to Criteria
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Criteria & Weights */}
            {step === 3 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Criteria & Importance Weights</h3>
                    <p className="text-xs text-slate-500">
                      Assign weights reflecting your priorities. Total weights must sum to exactly 100%.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                        isValidWeight
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      Total Weight: {totalWeight}% {isValidWeight ? '✓' : '(Must be 100%)'}
                    </span>

                    <Button variant="secondary" size="sm" onClick={handleAutoBalanceWeights}>
                      Auto-Balance
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {criteria.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-4">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            Criterion Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Placement Outcomes"
                            value={c.name}
                            onChange={(e) => updateCriterion(c.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                          />
                        </div>

                        <div className="sm:col-span-4">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            Optimization Direction
                          </label>
                          <div className="flex rounded-lg border border-slate-300 overflow-hidden bg-white">
                            <button
                              type="button"
                              onClick={() => updateCriterion(c.id, 'direction', 'higher')}
                              className={`flex-1 py-2 px-2.5 text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                                c.direction === 'higher'
                                  ? 'bg-emerald-600 text-white'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" /> Higher is Better
                            </button>
                            <button
                              type="button"
                              onClick={() => updateCriterion(c.id, 'direction', 'lower')}
                              className={`flex-1 py-2 px-2.5 text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                                c.direction === 'lower'
                                  ? 'bg-amber-600 text-white'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <ArrowDownRight className="w-3.5 h-3.5" /> Lower is Better
                            </button>
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            Weight: <strong className="text-indigo-600">{c.weight}%</strong>
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={c.weight}
                            onChange={(e) => updateCriterion(c.id, 'weight', Number(e.target.value))}
                            className="w-full px-3 py-2 text-sm font-bold text-center rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                          />
                        </div>

                        <div className="sm:col-span-1 flex justify-end sm:pt-4">
                          <button
                            onClick={() => removeCriterion(c.id)}
                            disabled={criteria.length <= 1}
                            className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-white disabled:opacity-30 transition-colors"
                            title="Remove criterion"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 flex-wrap gap-3">
                  <Button variant="secondary" size="sm" icon={Plus} onClick={addCriterion}>
                    Add Another Criterion
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="md" onClick={prevStep} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={nextStep}
                      icon={ArrowRight}
                      disabled={!isValidWeight}
                    >
                      Continue to Data Matrix
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Decision Data Matrix */}
            {step === 4 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-lg">Input Decision Matrix Data</h3>
                  <p className="text-xs text-slate-500">
                    Enter quantitative numbers or ratings for each alternative across all criteria.
                  </p>
                </div>

                {/* Matrix Table Component */}
                <DecisionMatrix
                  alternatives={alternatives}
                  criteria={criteria}
                  values={matrixValues}
                  onChange={handleMatrixChange}
                  readOnly={false}
                />

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 flex-wrap gap-3">
                  <Button variant="secondary" size="md" onClick={prevStep} icon={ArrowLeft}>
                    Back
                  </Button>

                  <Button
                    variant="primary"
                    size="lg"
                    icon={Sparkles}
                    isLoading={isSubmitting}
                    onClick={handleSubmitDecision}
                  >
                    Calculate & Generate AI Intelligence
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default NewDecisionPage;
