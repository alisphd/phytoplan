import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { useExperimentStore } from '../store/useExperimentStore';
import { Experiment, ExperimentSetting, UniformityLevel, Treatment, Variable } from '../types';
import { Button, Input, Select, Card, CardContent, CardHeader, CardTitle } from '../components/ui';
import { recommendDesign } from '../lib/designEngine';
import { randomizeCRD, randomizeRCBD } from '../lib/randomizer';
import { suggestAnalysis } from '../lib/analysisSuggester';

const STEPS = [
  'Study Basics',
  'Setting & Conditions',
  'Factors & Treatments',
  'Replications & Units',
  'Variables & Schedule',
  'Review & Generate'
];

export function NewExperiment() {
  const navigate = useNavigate();
  const { addExperiment } = useExperimentStore();
  const [step, setStep] = useState(0);

  // Form State
  const [title, setTitle] = useState('');
  const [objective, setObjective] = useState('');
  const [hypothesis, setHypothesis] = useState('');
  const [cropSpecies, setCropSpecies] = useState('');
  const [pathogenPestStress, setPathogenPestStress] = useState('');
  
  const [settingType, setSettingType] = useState<ExperimentSetting>('greenhouse');
  const [uniformityLevel, setUniformityLevel] = useState<UniformityLevel>('high');
  
  const [treatments, setTreatments] = useState<Treatment[]>([
    { id: uuidv4(), code: 'T0', name: 'Control', description: 'Untreated control', isControl: true },
    { id: uuidv4(), code: 'T1', name: 'Treatment 1', description: '', isControl: false }
  ]);
  
  const [replications, setReplications] = useState(4);
  const [hasBlocks, setHasBlocks] = useState(false);
  
  const [variables, setVariables] = useState<Variable[]>([
    { id: uuidv4(), name: 'Plant Height', category: 'growth', unit: 'cm', timing: 'Weekly', method: 'Ruler', isDestructive: false }
  ]);
  const [durationDays, setDurationDays] = useState(28);

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleGenerate = () => {
    const isObservational = treatments.length === 0;
    const factorCount = 1; // Simplified for MVP

    const designOutput = recommendDesign({
      settingType,
      factorCount,
      uniformityLevel,
      hasBlocks,
      isObservational
    });

    let layoutUnits = [];
    if (designOutput.recommendedDesign === 'CRD') {
      layoutUnits = randomizeCRD(treatments, replications);
    } else if (designOutput.recommendedDesign === 'RCBD') {
      layoutUnits = randomizeRCBD(treatments, replications); // Using replications as blocks for simple MVP
    }

    const analysisGuidance = suggestAnalysis(designOutput.recommendedDesign, variables.some(v => v.timing.toLowerCase().includes('week') || v.timing.toLowerCase().includes('day')));

    const newExperiment: Experiment = {
      id: uuidv4(),
      title,
      objective,
      hypothesis,
      cropSpecies,
      pathogenPestStress,
      settingType,
      uniformityLevel,
      factors: [],
      treatments,
      replications,
      totalUnits: treatments.length * replications,
      hasBlocks,
      designRecommended: designOutput.recommendedDesign,
      designReason: designOutput.reason,
      designAlternatives: designOutput.alternatives,
      layoutUnits,
      variables,
      durationDays,
      schedule: [], // Simplified for MVP
      analysisGuidance,
      warnings: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    addExperiment(newExperiment);
    navigate(`/experiments/${newExperiment.id}`);
  };

  const fillSampleData = () => {
    setTitle('Efficacy of Novel Bio-fungicide on Wheat Rust');
    setObjective('To determine the optimal concentration of bio-fungicide X for controlling wheat rust under field conditions.');
    setHypothesis('Higher concentrations of bio-fungicide X will significantly reduce rust severity compared to the untreated control.');
    setCropSpecies('Triticum aestivum (Wheat)');
    setPathogenPestStress('Puccinia triticina (Leaf Rust)');
    setSettingType('field');
    setUniformityLevel('moderate');
    setHasBlocks(true);
    setReplications(4);
    setDurationDays(45);
    setTreatments([
      { id: uuidv4(), code: 'CTRL', name: 'Untreated Control', description: 'Water spray only', isControl: true },
      { id: uuidv4(), code: 'T1', name: 'Bio-fungicide 1x', description: 'Standard concentration', isControl: false },
      { id: uuidv4(), code: 'T2', name: 'Bio-fungicide 2x', description: 'Double concentration', isControl: false },
      { id: uuidv4(), code: 'STD', name: 'Chemical Standard', description: 'Commercial fungicide', isControl: false }
    ]);
    setVariables([
      { id: uuidv4(), name: 'Disease Severity', category: 'health', unit: '% leaf area', timing: 'Weekly', method: 'Visual assessment', isDestructive: false },
      { id: uuidv4(), name: 'Grain Yield', category: 'yield', unit: 'kg/ha', timing: 'Harvest', method: 'Combine harvester', isDestructive: true },
      { id: uuidv4(), name: 'Plant Height', category: 'growth', unit: 'cm', timing: 'Day 30', method: 'Measuring tape', isDestructive: false }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-slate-700 -z-10"></div>
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-emerald-500 dark:bg-emerald-400 -z-10 transition-all duration-300" style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}></div>
          {STEPS.map((s, i) => (
            <div key={s} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i <= step ? 'bg-emerald-600 dark:bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                {i + 1}
              </div>
              <span className={`text-xs mt-2 font-medium hidden sm:block ${i <= step ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">{STEPS[step]}</CardTitle>
          {step === 0 && (
            <Button variant="outline" size="sm" onClick={fillSampleData} className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30">
              Fill Sample Data
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 0 && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Experiment Title</label>
                <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Evaluation of biocontrol agents against wilt disease in tomato" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Objective</label>
                <Input value={objective} onChange={e => setObjective(e.target.value)} placeholder="What are you trying to achieve?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Hypothesis</label>
                <Input value={hypothesis} onChange={e => setHypothesis(e.target.value)} placeholder="What do you expect to happen?" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Crop / Species</label>
                  <Input value={cropSpecies} onChange={e => setCropSpecies(e.target.value)} placeholder="e.g., Solanum lycopersicum" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Pathogen / Pest / Stress</label>
                  <Input value={pathogenPestStress} onChange={e => setPathogenPestStress(e.target.value)} placeholder="e.g., Fusarium oxysporum" />
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Experimental Setting</label>
                <Select value={settingType} onChange={e => setSettingType(e.target.value as ExperimentSetting)}>
                  <option value="greenhouse">Greenhouse</option>
                  <option value="field">Field</option>
                  <option value="lab">Laboratory</option>
                  <option value="growth_chamber">Growth Chamber</option>
                  <option value="nursery_pot_trial">Nursery / Pot Trial</option>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Environmental Uniformity</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">How uniform are the conditions (light, temperature, soil) across the experimental area?</p>
                <Select value={uniformityLevel} onChange={e => setUniformityLevel(e.target.value as UniformityLevel)}>
                  <option value="high">High (Very uniform, e.g., controlled growth chamber)</option>
                  <option value="moderate">Moderate (Some variation, typical greenhouse)</option>
                  <option value="low">Low (High spatial variability, typical field)</option>
                </Select>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-slate-800 dark:text-slate-100">Treatments</h4>
                <Button variant="outline" size="sm" onClick={() => setTreatments([...treatments, { id: uuidv4(), code: `T${treatments.length}`, name: '', description: '', isControl: false }])}>
                  Add Treatment
                </Button>
              </div>
              <div className="space-y-3">
                {treatments.map((t, index) => (
                  <div key={t.id} className="flex flex-col sm:flex-row gap-3 items-start p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <div className="w-full sm:w-16">
                      <Input value={t.code} onChange={e => {
                        const newT = [...treatments];
                        newT[index].code = e.target.value;
                        setTreatments(newT);
                      }} placeholder="Code" />
                    </div>
                    <div className="flex-1 w-full">
                      <Input value={t.name} onChange={e => {
                        const newT = [...treatments];
                        newT[index].name = e.target.value;
                        setTreatments(newT);
                      }} placeholder="Treatment Name" />
                    </div>
                    <div className="flex items-center h-10 px-2 w-full sm:w-auto">
                      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input type="checkbox" checked={t.isControl} onChange={e => {
                          const newT = [...treatments];
                          newT[index].isControl = e.target.checked;
                          setTreatments(newT);
                        }} className="rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-900" />
                        Control
                      </label>
                    </div>
                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 w-full sm:w-auto" onClick={() => setTreatments(treatments.filter((_, i) => i !== index))}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Number of Replications</label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">How many times will each treatment be repeated?</p>
                <Input type="number" min="1" value={replications} onChange={e => setReplications(parseInt(e.target.value) || 1)} />
              </div>
              <div className="mt-6">
                <label className="flex items-center gap-3 p-4 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <input type="checkbox" checked={hasBlocks} onChange={e => setHasBlocks(e.target.checked)} className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-900" />
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">Use Blocking</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Group replications into blocks to account for environmental gradients (e.g., a slope in a field).</p>
                  </div>
                </label>
              </div>
              <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                <p className="font-medium">Total Experimental Units: {treatments.length * replications}</p>
                <p className="text-sm mt-1">Make sure you have enough pots/plots/plants available.</p>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-slate-800 dark:text-slate-100">Variables to Measure</h4>
                <Button variant="outline" size="sm" onClick={() => setVariables([...variables, { id: uuidv4(), name: '', category: 'growth', unit: '', timing: '', method: '', isDestructive: false }])}>
                  Add Variable
                </Button>
              </div>
              <div className="space-y-3">
                {variables.map((v, index) => (
                  <div key={v.id} className="flex flex-col sm:flex-row flex-wrap gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <Input className="flex-1 min-w-[150px] w-full sm:w-auto" value={v.name} onChange={e => {
                      const newV = [...variables];
                      newV[index].name = e.target.value;
                      setVariables(newV);
                    }} placeholder="Variable Name (e.g., Disease Severity)" />
                    <Input className="w-full sm:w-24" value={v.unit} onChange={e => {
                      const newV = [...variables];
                      newV[index].unit = e.target.value;
                      setVariables(newV);
                    }} placeholder="Unit (e.g., %)" />
                    <Input className="w-full sm:w-32" value={v.timing} onChange={e => {
                      const newV = [...variables];
                      newV[index].timing = e.target.value;
                      setVariables(newV);
                    }} placeholder="Timing (e.g., Day 7, 14)" />
                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 w-full sm:w-auto" onClick={() => setVariables(variables.filter((_, i) => i !== index))}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Experiment Duration (Days)</label>
                <Input type="number" min="1" value={durationDays} onChange={e => setDurationDays(parseInt(e.target.value) || 1)} />
              </div>
            </>
          )}

          {step === 5 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Ready to Generate Plan</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
                PhytoPlan will now analyze your inputs, recommend the best experimental design, and generate a randomized layout and data collection sheets.
              </p>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 text-left max-w-md mx-auto mb-8">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Summary:</p>
                <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside">
                  <li><strong>Setting:</strong> {settingType}</li>
                  <li><strong>Treatments:</strong> {treatments.length}</li>
                  <li><strong>Replications:</strong> {replications}</li>
                  <li><strong>Total Units:</strong> {treatments.length * replications}</li>
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack} disabled={step === 0}>Back</Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={handleNext}>Next Step</Button>
        ) : (
          <Button onClick={handleGenerate} className="bg-emerald-600 hover:bg-emerald-700">Generate Experiment Plan</Button>
        )}
      </div>
    </div>
  );
}
