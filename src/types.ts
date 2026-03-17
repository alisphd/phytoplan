export type ExperimentSetting = 'greenhouse' | 'field' | 'lab' | 'growth_chamber' | 'molecular_trial' | 'nursery_pot_trial';

export type UniformityLevel = 'high' | 'moderate' | 'low';

export type DesignType = 'CRD' | 'RCBD' | 'Factorial' | 'Split-Plot' | 'Observational/Survey';

export interface Treatment {
  id: string;
  code: string;
  name: string;
  description: string;
  isControl: boolean;
}

export interface Factor {
  id: string;
  name: string;
  levels: number;
  description: string;
}

export interface Variable {
  id: string;
  name: string;
  category: string;
  unit: string;
  timing: string;
  method: string;
  isDestructive: boolean;
}

export interface ScheduleEvent {
  id: string;
  day: number;
  activity: string;
  notes: string;
}

export interface LayoutUnit {
  id: string;
  unitLabel: string;
  blockId?: string;
  assignedTreatmentId: string;
  positionRow?: number;
  positionCol?: number;
}

export interface AnalysisGuidance {
  suggestedTest: string;
  reason: string;
  assumptions: string[];
  notes: string;
}

export interface Warning {
  type: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
}

export interface Experiment {
  id: string;
  title: string;
  objective: string;
  hypothesis: string;
  cropSpecies: string;
  pathogenPestStress: string;
  settingType: ExperimentSetting;
  uniformityLevel: UniformityLevel;
  
  factors: Factor[];
  treatments: Treatment[];
  replications: number;
  totalUnits: number;
  hasBlocks: boolean;
  
  designRecommended?: DesignType;
  designReason?: string;
  designAlternatives?: string[];
  
  layoutUnits: LayoutUnit[];
  variables: Variable[];
  durationDays: number;
  schedule: ScheduleEvent[];
  
  analysisGuidance?: AnalysisGuidance;
  warnings: Warning[];
  
  createdAt: string;
  updatedAt: string;
}
