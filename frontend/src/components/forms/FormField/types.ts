import type { FieldDefinition } from '../../../core/types/onboarding';

export interface FieldElementProps {
  field: FieldDefinition;
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
  formData?: Record<string, unknown>;
}
