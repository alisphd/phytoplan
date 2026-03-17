import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Select } from '../components/ui';
import { Save, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';

export function Settings() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Application Settings</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Configure your default preferences for experimental design.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900 dark:text-slate-100">Dark Mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle between light and dark themes.</p>
            </div>
            <Button variant="outline" onClick={toggleTheme} className="flex items-center gap-2">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>General Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Default Unit System</label>
              <Select defaultValue="metric">
                <option value="metric">Metric (cm, g, L)</option>
                <option value="imperial">Imperial (in, oz, gal)</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date Format</label>
              <Select defaultValue="iso">
                <option value="iso">YYYY-MM-DD</option>
                <option value="us">MM/DD/YYYY</option>
                <option value="eu">DD/MM/YYYY</option>
              </Select>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Export Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-900" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Include warnings in PDF exports</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-900" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Generate separate sheets for each block in Excel/CSV</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-900" />
                <span className="text-sm text-slate-700 dark:text-slate-300">Auto-save drafts while editing</span>
              </label>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex justify-end">
            <Button className="flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-red-600 dark:text-red-500">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Permanently delete all saved experiments and reset application data.</p>
          <Button variant="destructive" onClick={() => {
            if (window.confirm('Are you absolutely sure? This action cannot be undone.')) {
              localStorage.removeItem('phytoplan-storage');
              window.location.reload();
            }
          }}>
            Clear All Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
