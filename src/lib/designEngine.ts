import { DesignType, ExperimentSetting, UniformityLevel } from '../types';

interface DesignInput {
  settingType: ExperimentSetting;
  factorCount: number;
  uniformityLevel: UniformityLevel;
  hasBlocks: boolean;
  isObservational: boolean;
}

interface DesignOutput {
  recommendedDesign: DesignType;
  reason: string;
  alternatives: string[];
}

export function recommendDesign(input: DesignInput): DesignOutput {
  if (input.isObservational) {
    return {
      recommendedDesign: 'Observational/Survey',
      reason: 'No imposed treatments were specified. The goal is to record incidence/severity or field observations.',
      alternatives: []
    };
  }

  if (input.factorCount >= 2) {
    return {
      recommendedDesign: 'Factorial',
      reason: 'Two or more factors are studied together, allowing for the analysis of interaction effects (e.g., treatment × variety).',
      alternatives: ['Split-Plot if one factor is harder to apply than another (e.g., irrigation vs. seed treatment).']
    };
  }

  if (input.settingType === 'field' || input.hasBlocks || input.uniformityLevel !== 'high') {
    return {
      recommendedDesign: 'RCBD',
      reason: 'Field experiments or settings with spatial/environmental variability benefit from blocking. Blocking reduces error caused by environmental variability and improves treatment comparison.',
      alternatives: ['CRD only if the field is highly uniform, which is uncommon in most field trials.']
    };
  }

  return {
    recommendedDesign: 'CRD',
    reason: 'Greenhouse, lab, or highly uniform conditions are suitable for a Completely Randomized Design. It maximizes degrees of freedom for error.',
    alternatives: ['RCBD if you suspect a gradient in temperature, light, or humidity across the bench/room.']
  };
}
