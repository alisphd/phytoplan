import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useExperimentStore } from '../store/useExperimentStore';
import { Card, CardContent, CardHeader, CardTitle, Button } from '../components/ui';
import { Download, ArrowLeft, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function ExperimentDetail() {
  const { id } = useParams<{ id: string }>();
  const { getExperiment } = useExperimentStore();
  const experiment = getExperiment(id!);

  if (!experiment) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Experiment not found</h2>
        <Link to="/" className="mt-4 inline-block text-emerald-600 dark:text-emerald-400 hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  const exportCSV = () => {
    const headers = ['Block/Rep', 'Unit Label', 'Treatment Code', 'Treatment Name', ...experiment.variables.map(v => `${v.name} (${v.unit})`), 'Notes'];
    const rows = experiment.layoutUnits.map(unit => {
      const treatment = experiment.treatments.find(t => t.id === unit.assignedTreatmentId);
      return [
        unit.blockId || 'N/A',
        unit.unitLabel,
        treatment?.code || '',
        treatment?.name || '',
        ...experiment.variables.map(() => ''),
        ''
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${experiment.title || 'experiment'}_datasheet.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link to="/" className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
        </Link>
        <div className="flex gap-3">
          <Button variant="outline" onClick={exportCSV} className="flex items-center gap-2 w-full sm:w-auto">
            <Download className="w-4 h-4" /> Export Data Sheet (CSV)
          </Button>
        </div>
      </div>

      {/* Title & Summary */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">{experiment.title || 'Untitled Experiment'}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">{experiment.objective}</p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-700">
            {experiment.settingType.replace('_', ' ')}
          </span>
          <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium border border-emerald-200 dark:border-emerald-900/50 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> {experiment.designRecommended}
          </span>
          <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-900/50">
            {experiment.totalUnits} Experimental Units
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Design & Analysis */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Design Recommendation */}
          <Card className="border-emerald-200 dark:border-emerald-900/50 shadow-sm">
            <CardHeader className="bg-emerald-50/50 dark:bg-emerald-900/20 border-b border-emerald-100 dark:border-emerald-900/50 pb-4">
              <CardTitle className="text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                Recommended Design: {experiment.designRecommended}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{experiment.designReason}</p>
              {experiment.designAlternatives && experiment.designAlternatives.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Alternatives considered:</p>
                  <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    {experiment.designAlternatives.map((alt, i) => <li key={i}>{alt}</li>)}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Randomized Layout Table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Randomized Layout</CardTitle>
              <Button variant="ghost" size="sm" className="text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400">
                <RefreshCw className="w-4 h-4 mr-2" /> Re-randomize
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="px-4 py-3 font-medium">Block / Rep</th>
                      <th className="px-4 py-3 font-medium">Unit Label</th>
                      <th className="px-4 py-3 font-medium">Treatment Code</th>
                      <th className="px-4 py-3 font-medium">Treatment Name</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {experiment.layoutUnits.map((unit) => {
                      const treatment = experiment.treatments.find(t => t.id === unit.assignedTreatmentId);
                      return (
                        <tr key={unit.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{unit.blockId || '-'}</td>
                          <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{unit.unitLabel}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-mono border border-slate-200 dark:border-slate-700">
                              {treatment?.code}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{treatment?.name}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Statistical Guidance */}
          {experiment.analysisGuidance && (
            <Card>
              <CardHeader>
                <CardTitle>Statistical Analysis Guidance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">Suggested Test</h4>
                  <p className="text-lg font-medium text-emerald-700 dark:text-emerald-400">{experiment.analysisGuidance.suggestedTest}</p>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">{experiment.analysisGuidance.reason}</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">Key Assumptions to Check</h4>
                    <ul className="space-y-2">
                      {experiment.analysisGuidance.assumptions.map((assump, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 mt-1.5 mr-2 flex-shrink-0"></span>
                          {assump}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">Important Notes</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-amber-50 dark:bg-amber-900/30 p-3 rounded-md border border-amber-100 dark:border-amber-900/50 text-amber-900 dark:text-amber-400">
                      <AlertTriangle className="w-4 h-4 inline mr-1 -mt-0.5 text-amber-600 dark:text-amber-500" />
                      {experiment.analysisGuidance.notes}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column: Details & Variables */}
        <div className="space-y-8">
          
          {/* Treatments Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Treatments ({experiment.treatments.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {experiment.treatments.map(t => (
                  <li key={t.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">{t.code}</span>
                      <span className="font-medium text-slate-800 dark:text-slate-200">{t.name || 'Unnamed'}</span>
                    </div>
                    {t.isControl && <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">Control</span>}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Variables Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Variables to Measure</CardTitle>
            </CardHeader>
            <CardContent>
              {experiment.variables.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 italic">No variables defined.</p>
              ) : (
                <ul className="space-y-4">
                  {experiment.variables.map(v => (
                    <li key={v.id} className="border-l-2 border-emerald-500 pl-3 py-1">
                      <p className="font-medium text-slate-800 dark:text-slate-200 text-sm">{v.name}</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {v.unit && <span>Unit: <span className="font-medium text-slate-700 dark:text-slate-300">{v.unit}</span></span>}
                        {v.timing && <span>Timing: <span className="font-medium text-slate-700 dark:text-slate-300">{v.timing}</span></span>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Study Details */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Study Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-slate-500 dark:text-slate-400 mb-1">Hypothesis</p>
                <p className="text-slate-800 dark:text-slate-200 font-medium">{experiment.hypothesis || 'Not specified'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Crop/Species</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">{experiment.cropSpecies || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Pathogen/Stress</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">{experiment.pathogenPestStress || 'N/A'}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Duration</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">{experiment.durationDays} Days</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Replications</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium">{experiment.replications}</p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
