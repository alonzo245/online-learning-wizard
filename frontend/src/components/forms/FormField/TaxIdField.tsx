import { Input, TextField } from "react-aria-components";
import { formatSSN, formatEIN } from "../../../core/utils/flowHelpers";
import type { FieldElementProps } from "./types";
import { inputClass, ariaProps } from "./shared";

export function TaxIdField({ field, value, onChange, error, formData }: FieldElementProps) {
  const taxIdType = formData?.taxIdType as string | undefined;
  const placeholder =
    taxIdType === "ssn" ? "XXX-XX-XXXX" : taxIdType === "ein" ? "XX-XXXXXXX" : "XXX-XX-XXXX or XX-XXXXXXX";
  const maxLength = taxIdType === "ein" ? 10 : 11;

  const handleChange = (inputValue: string) => {
    if (taxIdType === "ein") onChange(formatEIN(inputValue));
    else onChange(formatSSN(inputValue));
  };

  return (
    <TextField
      name={field.fieldId}
      isRequired={field.required}
      isInvalid={!!error}
      validationBehavior="aria"
      className="w-full"
    >
      <Input
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        value={String(value ?? "")}
        onChange={(e) => handleChange(e.target.value)}
        maxLength={maxLength}
        className={inputClass(error)}
        {...ariaProps(field.fieldId, field.helpText, error)}
      />
    </TextField>
  );
}
