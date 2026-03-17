import { AnalysisGuidance, DesignType } from '../types';

export function suggestAnalysis(design: DesignType, hasRepeatedMeasures: boolean): AnalysisGuidance {
  let guidance: AnalysisGuidance = {
    suggestedTest: '',
    reason: '',
    assumptions: [
      'Normality of residuals',
      'Homogeneity of variance',
      'Independence of observations'
    ],
    notes: ''
  };

  switch (design) {
    case 'CRD':
      guidance.suggestedTest = 'One-way ANOVA';
      guidance.reason = 'Appropriate for comparing means of 3 or more independent groups with a single factor.';
      guidance.notes = 'Use post hoc comparison like Tukey HSD if ANOVA is significant.';
      break;
    case 'RCBD':
      guidance.suggestedTest = 'ANOVA with block effect';
      guidance.reason = 'Accounts for variability between blocks, increasing precision for treatment comparisons.';
      guidance.assumptions.push('Correct blocking structure (no interaction between block and treatment)');
      guidance.notes = 'Use treatment mean comparison (e.g., Tukey HSD) post hoc.';
      break;
    case 'Factorial':
      guidance.suggestedTest = 'Two-way ANOVA (or higher)';
      guidance.reason = 'Tests main effects of each factor and their interaction effect.';
      guidance.notes = 'If interaction is significant, analyze simple main effects.';
      break;
    case 'Split-Plot':
      guidance.suggestedTest = 'Split-plot ANOVA (Mixed Model)';
      guidance.reason = 'Accounts for different error terms for main plots and subplots.';
      guidance.notes = 'Main plot effects are tested against main plot error, subplots against subplot error.';
      break;
    case 'Observational/Survey':
      guidance.suggestedTest = 'Descriptive statistics, Correlation, or Regression';
      guidance.reason = 'No treatments imposed; analysis focuses on relationships or summarizing data.';
      guidance.notes = 'Consider chi-square for categorical data or generalized linear models.';
      break;
    default:
      guidance.suggestedTest = 'Consult a statistician';
      guidance.reason = 'Design type not recognized.';
  }

  if (hasRepeatedMeasures) {
    guidance.notes += ' Repeated disease scoring detected: Consider Repeated Measures ANOVA or calculating AUDPC (Area Under Disease Progress Curve).';
  }

  return guidance;
}
