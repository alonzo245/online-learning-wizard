import type { FieldDefinition } from "../../../core/types/onboarding";
import type { FieldElementProps } from "./types";
import { TextInputField } from "./TextInputField";
import { TaxIdField } from "./TaxIdField";
import { TextAreaField } from "./TextAreaField";
import { DateField } from "./DateField";
import { SelectField } from "./SelectField";
import { NumberField } from "./NumberField";
import { CheckboxField } from "./CheckboxField";
import { FileField } from "./FileField";

export interface FormFieldProps {
  field: FieldDefinition;
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
  formData?: Record<string, unknown>;
}

function renderField(props: FieldElementProps): React.ReactNode {
  const { field } = props;
  switch (field.type) {
    case "email":
    case "tel":
    case "text":
      return field.fieldId === "taxId" ? (
        <TaxIdField {...props} />
      ) : (
        <TextInputField {...props} />
      );
    case "textarea":
      return <TextAreaField {...props} />;
    case "date":
      return <DateField {...props} />;
    case "select":
      return <SelectField {...props} />;
    case "number":
      return <NumberField {...props} />;
    case "checkbox":
      return <CheckboxField {...props} />;
    case "file":
      return <FileField {...props} />;
    default:
      return null;
  }
}

export default function FormField({
  field,
  value,
  onChange,
  error,
  formData,
}: FormFieldProps) {
  const showLabel = field.type !== "checkbox";
  const props: FieldElementProps = { field, value, onChange, error, formData };

  return (
    <div className="mb-4">
      {showLabel && (
        <label
          htmlFor={field.fieldId}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {field.label}
          {field.required && (
            <span className="text-red-500 ml-1" aria-label="required">
              *
            </span>
          )}
        </label>
      )}
      {renderField(props)}
      {field.helpText && (
        <p
          id={`${field.fieldId}-help`}
          className="mt-1 text-sm text-gray-500"
          role="note"
        >
          {field.helpText}
        </p>
      )}
      {error && (
        <p
          id={`${field.fieldId}-error`}
          className="mt-1 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
