export interface FieldDefinition {
  fieldId: string;
  type:
    | "text"
    | "email"
    | "tel"
    | "date"
    | "select"
    | "file"
    | "textarea"
    | "number"
    | "checkbox";
  label: string;
  placeholder?: string;
  helpText?: string;
  required: boolean;
  pattern?: string;
  validationMessage?: string;
  minLength?: number;
  maxLength?: number;
  options?: { value: string; label: string }[]; // For select fields
  showWhen?: { field: string; value: any }; // Conditionally show field when another field has a specific value
}

export interface StepDefinition {
  stepId: string;
  name: string;
  description: string;
  requiredFields: FieldDefinition[];
  submittedData?: Record<string, any>; // For resume functionality
}

export interface StepSubmissionResult {
  isValid: boolean;
  errors: Record<string, string>;
  nextStepId: string | null;
  flowState?: {
    currentStepId: string;
    completedSteps: string[];
  };
}
