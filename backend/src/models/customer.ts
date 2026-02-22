export interface CustomerAttributes {
  role: 'teacher' | 'student' | 'admin' | 'guest';
  location?: 'US' | 'non-US';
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
