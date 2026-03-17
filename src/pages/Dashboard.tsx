import React from 'react';
import { Link } from 'react-router-dom';
import { useExperimentStore } from '../store/useExperimentStore';
import { PlusCircle, FileText, Database, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button } from '../components/ui';

export function Dashboard() {
  const { experiments } = useExperimentStore();

  const recentExperiments = experiments.slice().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6 flex items-center">
            <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 mr-4">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Experiments</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{experiments.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 mr-4">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Most Used Design</p>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {experiments.length > 0 ? (
                  Object.entries(experiments.reduce((acc, exp) => {
                    if (exp.designRecommended) {
                      acc[exp.designRecommended] = (acc[exp.designRecommended] || 0) + 1;
                    }
                    return acc;
                  }, {} as Record<string, number>)).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
                ) : 'N/A'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Recent Experiments</h2>
        <Link to="/new">
          <Button className="flex items-center gap-2">
            <PlusCircle className="w-4 h-4" />
            New Experiment
          </Button>
        </Link>
      </div>

      {/* Recent Experiments List */}
      <div className="bg-white dark:bg-slate-900 shadow-sm rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {recentExperiments.length === 0 ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            <FileText className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <p className="text-lg font-medium">No experiments yet</p>
            <p className="text-sm mt-1">Create your first experiment plan to get started.</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Link to="/new" className="inline-block">
                <Button>Start Planning</Button>
              </Link>
              <Button variant="outline" onClick={() => useExperimentStore.getState().loadSampleData()}>
                Load Sample Data
              </Button>
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {recentExperiments.map((exp) => (
              <li key={exp.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <Link to={`/experiments/${exp.id}`} className="text-lg font-medium text-emerald-600 dark:text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400">
                    {exp.title || 'Untitled Experiment'}
                  </Link>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{exp.objective || 'No objective defined'}</p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md font-medium">{exp.settingType}</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md font-medium">{exp.designRecommended || 'Draft'}</span>
                    <span>Updated {new Date(exp.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <Link to={`/experiments/${exp.id}`} className="shrink-0">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto">View Details</Button>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
