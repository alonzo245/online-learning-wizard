import type { StepDefinition } from '../../models/step';
import { COUNTRIES, US_STATES } from '../constants';

export const locationConfirmationStep: StepDefinition = {
  stepId: 'location-confirmation',
  name: 'Country & Region',
  description: 'Select your country; US users can select state',
  requiredFields: [
    {
      fieldId: 'country',
      type: 'select',
      label: 'Country',
      required: true,
      options: COUNTRIES,
    },
    {
      fieldId: 'state',
      type: 'select',
      label: 'State',
      required: false,
      options: US_STATES,
      showWhen: { field: 'country', value: 'US' },
    },
  ],
};
