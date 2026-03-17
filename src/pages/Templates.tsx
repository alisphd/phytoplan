import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button } from '../components/ui';
import { Beaker, Bug, Leaf, Droplets, Sun, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';

const TEMPLATES = [
  {
    id: 't1',
    name: 'Fungicide Efficacy Trial',
    category: 'Plant Pathology',
    icon: Beaker,
    description: 'Evaluate the effectiveness of different fungicides against a specific pathogen.',
    variables: ['Disease Incidence (%)', 'Disease Severity Score', 'Plant Height (cm)', 'Marketable Yield (kg)'],
    setting: 'Greenhouse or Field',
    color: 'text-purple-600',
    bg: 'bg-purple-100'
  },
  {
    id: 't2',
    name: 'Drought Stress Experiment',
    category: 'Plant Physiology',
    icon: Sun,
    description: 'Assess plant tolerance and physiological responses to varying levels of water deficit.',
    variables: ['Relative Water Content (%)', 'Stomatal Conductance', 'Chlorophyll Content (SPAD)', 'Dry Biomass (g)'],
    setting: 'Growth Chamber or Greenhouse',
    color: 'text-amber-600',
    bg: 'bg-amber-100'
  },
  {
    id: 't3',
    name: 'Seed Germination Assay',
    category: 'General Plant Science',
    icon: Sprout,
    description: 'Test the effect of treatments (e.g., priming, temperature) on seed germination rates.',
    variables: ['Germination Percentage (%)', 'Mean Germination Time (days)', 'Radicle Length (mm)', 'Vigor Index'],
    setting: 'Laboratory (Petri dishes)',
    color: 'text-emerald-600',
    bg: 'bg-emerald-100'
  },
  {
    id: 't4',
    name: 'Insect Mortality Bioassay',
    category: 'Entomology',
    icon: Bug,
    description: 'Determine the lethal dose or time for an insecticide or biocontrol agent.',
    variables: ['Mortality (%)', 'Time to Death (hours)', 'Feeding Damage Score'],
    setting: 'Laboratory',
    color: 'text-red-600',
    bg: 'bg-red-100'
  },
  {
    id: 't5',
    name: 'Nutrient Deficiency Study',
    category: 'Agronomy',
    icon: Droplets,
    description: 'Observe symptoms and growth impacts of omitting specific macro/micronutrients.',
    variables: ['Leaf Area (cm²)', 'Chlorophyll Content', 'Shoot Dry Weight (g)', 'Root:Shoot Ratio'],
    setting: 'Greenhouse (Hydroponics/Sand)',
    color: 'text-blue-600',
    bg: 'bg-blue-100'
  },
  {
    id: 't6',
    name: 'Varietal Comparison Trial',
    category: 'Plant Breeding',
    icon: Leaf,
    description: 'Compare yield and agronomic traits of multiple crop varieties under standard conditions.',
    variables: ['Days to Flowering', 'Plant Height (cm)', 'Yield per Plant (g)', '1000-seed weight (g)'],
    setting: 'Field',
    color: 'text-teal-600',
    bg: 'bg-teal-100'
  }
];

export function Templates() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Experiment Templates</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Start your planning faster with pre-configured templates for common plant science studies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((template) => {
          const Icon = template.icon;
          return (
            <Card key={template.id} className="flex flex-col h-full hover:shadow-md transition-shadow border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${template.bg} dark:bg-opacity-20 ${template.color} dark:text-opacity-90 mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full">
                    {template.category}
                  </span>
                </div>
                <CardTitle className="text-lg leading-tight text-slate-900 dark:text-slate-100">{template.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-1">{template.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">Common Variables</p>
                    <div className="flex flex-wrap gap-2">
                      {template.variables.slice(0, 3).map((v, i) => (
                        <span key={i} className="text-xs bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md">
                          {v}
                        </span>
                      ))}
                      {template.variables.length > 3 && (
                        <span className="text-xs bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-500 px-2 py-1 rounded-md">
                          +{template.variables.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Link to="/new" className="w-full block">
                      <Button className="w-full bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:border-emerald-300 dark:hover:border-emerald-800">
                        Use Template
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
