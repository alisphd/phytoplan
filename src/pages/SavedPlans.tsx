import React from 'react';
import { Link } from 'react-router-dom';
import { useExperimentStore } from '../store/useExperimentStore';
import { Card, CardContent, CardHeader, CardTitle, Button } from '../components/ui';
import { FileText, Trash2, Calendar, LayoutGrid, Beaker } from 'lucide-react';

export function SavedPlans() {
  const { experiments, deleteExperiment } = useExperimentStore();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Saved Experiment Plans</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Manage and export your previously designed experiments.</p>
        </div>
        <Link to="/new">
          <Button>Create New Plan</Button>
        </Link>
      </div>

      {experiments.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 border-dashed">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">No saved plans</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">You haven't created any experimental designs yet. Start a new plan to see it here.</p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/new">
              <Button variant="outline">Start Planning</Button>
            </Link>
            <Button variant="outline" onClick={() => useExperimentStore.getState().loadSampleData()}>
              Load Sample Data
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiments.map((exp) => (
            <Card key={exp.id} className="flex flex-col h-full hover:shadow-md transition-shadow border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400">
                    {exp.designRecommended || 'Draft'}
                  </span>
                  <button 
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this experiment?')) {
                        deleteExperiment(exp.id);
                      }
                    }}
                    className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <CardTitle className="text-lg leading-tight mt-3 text-slate-900 dark:text-slate-100">{exp.title || 'Untitled Experiment'}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-6 flex-1">{exp.objective || 'No objective defined.'}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                    <LayoutGrid className="w-4 h-4 mr-2 text-slate-400 dark:text-slate-500" />
                    {exp.totalUnits} Units ({exp.replications} Reps)
                  </div>
                  <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                    <Beaker className="w-4 h-4 mr-2 text-slate-400 dark:text-slate-500" />
                    {exp.treatments.length} Treatments
                  </div>
                  <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                    <Calendar className="w-4 h-4 mr-2 text-slate-400 dark:text-slate-500" />
                    Updated {new Date(exp.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                  <Link to={`/experiments/${exp.id}`} className="flex-1">
                    <Button className="w-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600">
                      View Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
