import { StepDefinition } from "../types/onboarding";

export function getFieldValue(
  fieldId: string,
  submittedData?: Record<string, any>,
): any {
  return submittedData?.[fieldId] || "";
}

export function isStepComplete(step: StepDefinition): boolean {
  if (!step.submittedData) return false;

  return step.requiredFields.every((field) => {
    const value = step.submittedData?.[field.fieldId];
    return field.required
      ? value !== undefined && value !== null && value !== ""
      : true;
  });
}

export function formatFieldValue(
  _fieldId: string,
  value: any,
  fieldType: string,
): string {
  if (value === null || value === undefined) return "";

  if (fieldType === "date" && value instanceof Date) {
    return value.toISOString().split("T")[0];
  }

  return String(value);
}

/** Format SSN input as XXX-XX-XXXX */
export function formatSSN(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

/** Format EIN input as XX-XXXXXXX */
export function formatEIN(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 9);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}-${digits.slice(2)}`;
}
