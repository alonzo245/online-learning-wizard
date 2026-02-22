import { Button, ListBox, ListBoxItem, Popover, Select, SelectValue } from 'react-aria-components';
import { COUNTRIES, US_STATES } from '../../../core/utils/countries';
import type { FieldElementProps } from './types';
import { buttonClass, ariaProps } from './shared';

export function SelectField({ field, value, onChange, error, formData }: FieldElementProps) {
  let displayOptions = field.options ?? [];
  if (field.fieldId === 'state' && formData?.country === 'US') {
    displayOptions = US_STATES;
  } else if (field.fieldId === 'state' && formData?.country && formData.country !== 'US') {
    displayOptions = field.options ?? COUNTRIES;
  }

  const displayValue = value
    ? displayOptions.find((opt) => opt.value === value)?.label
    : 'Select...';

  return (
    <Select
      name={field.fieldId}
      isRequired={field.required}
      isInvalid={!!error}
      selectedKey={(value != null && value !== '') ? String(value) : null}
      onSelectionChange={(key) => onChange(key)}
      className="w-full"
    >
      <Button
        className={buttonClass(error)}
        {...ariaProps(field.fieldId, field.helpText, error)}
      >
        <SelectValue>{displayValue}</SelectValue>
      </Button>
      {displayOptions.length > 0 && (
        <Popover className="w-[var(--trigger-width)] max-w-sm">
          <ListBox className="border border-gray-300 rounded-md bg-white shadow-lg max-h-60 overflow-auto min-w-0">
            {displayOptions.map((option) => (
              <ListBoxItem
                key={option.value}
                id={option.value}
                textValue={option.label}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                {option.label}
              </ListBoxItem>
            ))}
          </ListBox>
        </Popover>
      )}
    </Select>
  );
}
