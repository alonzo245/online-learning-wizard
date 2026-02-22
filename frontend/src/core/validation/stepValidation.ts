import { z } from "zod";
import type { StepDefinition, FieldDefinition } from "../types/onboarding";

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

function isFieldVisible(
  field: FieldDefinition,
  formData: Record<string, unknown>
): boolean {
  if (!field.showWhen) return true;
  const dependentValue = formData[field.showWhen.field];
  return dependentValue === field.showWhen.value;
}

function fieldToSchema(field: FieldDefinition): z.ZodTypeAny {
  const requiredMsg = `${field.label} is required`;

  switch (field.type) {
    case "number": {
      const num = z.union([
        z.number(),
        z.string().transform((s) => (s === "" ? undefined : Number(s))),
      ]);
      return field.required
        ? z.union([z.number(), z.string().min(1).transform(Number)])
        : num.optional();
    }
    case "checkbox": {
      const check = z.union([z.boolean(), z.literal("yes"), z.literal("no")]);
      return field.required
        ? z.union([z.literal(true), z.literal("yes")])
        : check.optional();
    }
    case "email": {
      const email = z.string().email("Invalid email format");
      return field.required ? email.min(1, requiredMsg) : email.optional();
    }
    case "date":
    case "text":
    case "tel":
    case "textarea":
    case "select":
    case "file":
    default: {
      let schema: z.ZodTypeAny = z.string();
      if (field.required) {
        schema = (schema as z.ZodString).min(1, requiredMsg);
      } else {
        schema = (schema as z.ZodString).optional();
      }
      if (field.minLength != null) {
        schema = (schema as z.ZodString).refine(
          (v) => v === undefined || v === "" || (v as string).length >= field.minLength!,
          `Must be at least ${field.minLength} characters`
        );
      }
      if (field.maxLength != null) {
        schema = (schema as z.ZodString).refine(
          (v) => v === undefined || v === "" || (v as string).length <= field.maxLength!,
          `Must be at most ${field.maxLength} characters`
        );
      }
      if (field.pattern) {
        schema = (schema as z.ZodString).refine(
          (v) =>
            v === undefined ||
            v === "" ||
            new RegExp(field.pattern!).test(v as string),
          field.validationMessage ?? "Invalid format"
        );
      }
      return schema;
    }
  }
}

/**
 * Validates step form data against the step definition using the same rules as the backend.
 * Use this before submitting to show errors immediately without a round-trip.
 */
export function validateStepData(
  step: StepDefinition,
  formData: Record<string, unknown>
): ValidationResult {
  const visibleFields = step.requiredFields.filter((f) =>
    isFieldVisible(f, formData)
  );

  const shape: Record<string, z.ZodTypeAny> = {};
  for (const field of visibleFields) {
    shape[field.fieldId] = fieldToSchema(field);
  }

  const schema = z.object(shape).passthrough();

  const result = schema.safeParse(formData);

  if (result.success) {
    return { isValid: true, errors: {} };
  }

  const errors: Record<string, string> = {};
  const issues = result.error.flatten().fieldErrors;
  for (const [key, messages] of Object.entries(issues)) {
    const msg = Array.isArray(messages) ? messages[0] : messages;
    if (msg) errors[key] = msg;
  }
  return {
    isValid: false,
    errors,
  };
}
