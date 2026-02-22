import type { StepDefinition } from '../../models/step';

export interface AgeConfirmationOptions {
  description?: string;
  helpText?: string;
}

const defaults: Required<AgeConfirmationOptions> = {
  description: 'Enter your date of birth',
  helpText: 'We need to verify your age for compliance',
};

export function createAgeConfirmationStep(
  options: AgeConfirmationOptions = {}
): StepDefinition {
  const { description, helpText } = { ...defaults, ...options };
  return {
    stepId: 'age-confirmation',
    name: 'Age Confirmation',
    description,
    requiredFields: [
      {
        fieldId: 'dateOfBirth',
        type: 'date',
        label: 'Date of Birth',
        required: true,
        helpText,
      },
    ],
  };
}

export const ageConfirmationStep: StepDefinition =
  createAgeConfirmationStep();
