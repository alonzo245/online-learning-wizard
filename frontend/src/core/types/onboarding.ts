// Frontend types matching backend API contracts
// These will be replaced by generated types from OpenAPI client

export interface CustomerAttributes {
  role: "teacher" | "student" | "admin" | "guest";
  location?: "US" | "non-US";
  dateOfBirth?: string; // ISO date format (YYYY-MM-DD)
  age?: number; // Calculated from dateOfBirth
  isMinor?: boolean; // Derived from age < 18
  partnerId?: string | null; // For future SSO/integration support
}

export interface FlowResult {
  flowId: string;
  initialStepId: string;
  flowMetadata: {
    name: string;
    description: string;
    totalSteps: number;
  };
}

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
  options?: { value: string; label: string }[];
  showWhen?: { field: string; value: any }; // Conditionally show field when another field has a specific value
}

export interface StepDefinition {
  stepId: string;
  name: string;
  description: string;
  requiredFields: FieldDefinition[];
  submittedData?: Record<string, any>;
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

export interface FlowState {
  flowId: string;
  flowTypeId?: string;
  currentStepId: string;
  completedSteps: string[];
  submittedData: Record<string, Record<string, any>>;
  createdAt: string;
  updatedAt: string;
}
