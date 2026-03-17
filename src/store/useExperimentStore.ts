import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Experiment } from '../types';
import { v4 as uuidv4 } from 'uuid';

const sampleId = uuidv4();
const t1Id = uuidv4();
const t2Id = uuidv4();
const t3Id = uuidv4();

const sampleExperiment: Experiment = {
  id: sampleId,
  title: 'Efficacy of Trichoderma against Fusarium Wilt in Tomato',
  objective: 'To evaluate the effectiveness of different Trichoderma strains in controlling Fusarium wilt.',
  hypothesis: 'Trichoderma strain T-22 will significantly reduce disease severity compared to the control.',
  cropSpecies: 'Solanum lycopersicum (Tomato)',
  pathogenPestStress: 'Fusarium oxysporum',
  settingType: 'greenhouse',
  uniformityLevel: 'moderate',
  factors: [],
  treatments: [
    { id: t1Id, code: 'CTRL', name: 'Untreated Control', description: 'Water only', isControl: true },
    { id: t2Id, code: 'T22', name: 'Trichoderma T-22', description: 'Standard commercial strain', isControl: false },
    { id: t3Id, code: 'T99', name: 'Trichoderma T-99', description: 'Novel isolate', isControl: false }
  ],
  replications: 4,
  totalUnits: 12,
  hasBlocks: true,
  designRecommended: 'RCBD',
  designReason: 'Greenhouse with moderate uniformity benefits from blocking to account for temperature/light gradients.',
  designAlternatives: ['CRD if the greenhouse is highly uniform.'],
  layoutUnits: [
    { id: uuidv4(), blockId: 'Block 1', unitLabel: 'Plot 1-1', assignedTreatmentId: t2Id },
    { id: uuidv4(), blockId: 'Block 1', unitLabel: 'Plot 1-2', assignedTreatmentId: t1Id },
    { id: uuidv4(), blockId: 'Block 1', unitLabel: 'Plot 1-3', assignedTreatmentId: t3Id },
    { id: uuidv4(), blockId: 'Block 2', unitLabel: 'Plot 2-1', assignedTreatmentId: t3Id },
    { id: uuidv4(), blockId: 'Block 2', unitLabel: 'Plot 2-2', assignedTreatmentId: t2Id },
    { id: uuidv4(), blockId: 'Block 2', unitLabel: 'Plot 2-3', assignedTreatmentId: t1Id },
    { id: uuidv4(), blockId: 'Block 3', unitLabel: 'Plot 3-1', assignedTreatmentId: t1Id },
    { id: uuidv4(), blockId: 'Block 3', unitLabel: 'Plot 3-2', assignedTreatmentId: t3Id },
    { id: uuidv4(), blockId: 'Block 3', unitLabel: 'Plot 3-3', assignedTreatmentId: t2Id },
    { id: uuidv4(), blockId: 'Block 4', unitLabel: 'Plot 4-1', assignedTreatmentId: t2Id },
    { id: uuidv4(), blockId: 'Block 4', unitLabel: 'Plot 4-2', assignedTreatmentId: t1Id },
    { id: uuidv4(), blockId: 'Block 4', unitLabel: 'Plot 4-3', assignedTreatmentId: t3Id },
  ],
  variables: [
    { id: uuidv4(), name: 'Disease Severity Index', category: 'health', unit: '%', timing: 'Weekly', method: 'Visual scale 0-5', isDestructive: false },
    { id: uuidv4(), name: 'Plant Height', category: 'growth', unit: 'cm', timing: 'Day 14, 28', method: 'Ruler', isDestructive: false },
    { id: uuidv4(), name: 'Dry Biomass', category: 'growth', unit: 'g', timing: 'Day 28', method: 'Oven dry', isDestructive: true }
  ],
  durationDays: 28,
  schedule: [],
  analysisGuidance: {
    suggestedTest: 'ANOVA with block effect',
    reason: 'Accounts for variability between blocks, increasing precision for treatment comparisons.',
    assumptions: ['Normality of residuals', 'Homogeneity of variance', 'Independence of observations', 'Correct blocking structure'],
    notes: 'Use treatment mean comparison (e.g., Tukey HSD) post hoc. Repeated disease scoring detected: Consider Repeated Measures ANOVA or calculating AUDPC (Area Under Disease Progress Curve).'
  },
  warnings: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

interface ExperimentState {
  experiments: Experiment[];
  addExperiment: (experiment: Experiment) => void;
  updateExperiment: (id: string, experiment: Partial<Experiment>) => void;
  deleteExperiment: (id: string) => void;
  getExperiment: (id: string) => Experiment | undefined;
  loadSampleData: () => void;
}

export const useExperimentStore = create<ExperimentState>()(
  persist(
    (set, get) => ({
      experiments: [sampleExperiment],
      addExperiment: (experiment) =>
        set((state) => ({ experiments: [...state.experiments, experiment] })),
      updateExperiment: (id, updatedFields) =>
        set((state) => ({
          experiments: state.experiments.map((exp) =>
            exp.id === id ? { ...exp, ...updatedFields, updatedAt: new Date().toISOString() } : exp
          ),
        })),
      deleteExperiment: (id) =>
        set((state) => ({
          experiments: state.experiments.filter((exp) => exp.id !== id),
        })),
      getExperiment: (id) => get().experiments.find((exp) => exp.id === id),
      loadSampleData: () => set((state) => ({ experiments: [...state.experiments, { ...sampleExperiment, id: uuidv4() }] })),
    }),
    {
      name: 'phytoplan-storage',
    }
  )
);
