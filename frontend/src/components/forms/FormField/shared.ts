import clsx from 'clsx';

export const inputClass = (error?: string) =>
  clsx(
    'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500',
    error ? 'border-red-500' : 'border-gray-300'
  );

export const buttonClass = (error?: string) =>
  clsx(
    'w-full px-3 py-2 border rounded-md text-left focus:outline-none focus:ring-2 focus:ring-primary-500',
    error ? 'border-red-500' : 'border-gray-300'
  );

export function ariaProps(fieldId: string, helpText?: string, error?: string) {
  return {
    'aria-describedby': helpText ? `${fieldId}-help` : undefined,
    'aria-errormessage': error ? `${fieldId}-error` : undefined,
  };
}
