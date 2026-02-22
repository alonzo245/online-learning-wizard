import { useState, useEffect } from "react";
import { Button } from "react-aria-components";
import {
  StepDefinition,
  StepSubmissionResult,
} from "../../core/types/onboarding";
import { useSubmitStep } from "../../core/hooks/useOnboardingFlow";
import { useUIStore } from "../../store/uiStore";
import FormField from "./FormField";
import { getFieldValue } from "../../core/utils/flowHelpers";
import { validateStepData } from "../../core/validation/stepValidation";
import clsx from "clsx";

interface DynamicFormProps {
  flowId: string;
  stepDefinition: StepDefinition;
  onStepComplete: (nextStepId: string | null) => void;
  /** If set, Back button navigates to this step via onBack; otherwise uses browser history */
  previousStepId?: string | null;
  onBack?: () => void;
}

export default function DynamicForm({
  flowId: _flowId,
  stepDefinition,
  onStepComplete,
  previousStepId,
  onBack,
}: DynamicFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submitStep = useSubmitStep();
  const { setIsFormDirty, reset: resetUI } = useUIStore();

  // Initialize form data from submitted data or empty
  useEffect(() => {
    const initialData: Record<string, any> = {};
    stepDefinition.requiredFields.forEach((field) => {
      initialData[field.fieldId] = getFieldValue(
        field.fieldId,
        stepDefinition.submittedData,
      );
    });
    setFormData(initialData);
    setErrors({});
    resetUI();
  }, [stepDefinition, resetUI]);

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormData((prev) => {
      const updated = { ...prev, [fieldId]: value };

      // If taxIdType changes, clear or reformat taxId
      if (fieldId === "taxIdType" && prev.taxIdType !== value) {
        const taxId = prev.taxId;
        if (taxId) {
          // Clear if type is cleared
          updated.taxId = "";
        }
      }

      // If country changes, clear state and zip code (for Individual US flow)
      if (fieldId === "country") {
        if (value !== "US") {
          // Clear state when switching away from US
          if (updated.state) {
            updated.state = "";
          }
          if (updated.zipCode) {
            updated.zipCode = "";
          }
        }
      }

      // If country changes and it's not US, clear state and zip code (for Personal Address step)
      if (fieldId === "country" && value !== "US") {
        if (updated.personalState) {
          updated.personalState = "";
        }
        if (updated.personalZipCode) {
          updated.personalZipCode = "";
        }
      }

      // If businessCountry changes and it's not US, clear business state and zip code
      if (fieldId === "businessCountry" && value !== "US") {
        if (updated.businessState) {
          updated.businessState = "";
        }
        if (updated.businessZipCode) {
          updated.businessZipCode = "";
        }
      }

      return updated;
    });
    setIsFormDirty(true);
    // Clear error for this field when user starts typing
    if (errors[fieldId]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate on frontend before sending (same rules as backend)
    const clientValidation = validateStepData(stepDefinition, formData);
    if (!clientValidation.isValid) {
      setErrors(clientValidation.errors);
      return;
    }

    submitStep.mutate(
      { formData },
      {
        onSuccess: (result: StepSubmissionResult) => {
          if (result.isValid) {
            setIsFormDirty(false);
            onStepComplete(result.nextStepId);
          } else {
            setErrors(result.errors);
          }
        },
        onError: (error) => {
          console.error("Submission error:", error);
          setErrors({ submit: "Failed to submit form. Please try again." });
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto" noValidate>
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {stepDefinition.name}
        </h2>
        <p className="text-gray-600 mb-6">{stepDefinition.description}</p>

        <div className="space-y-4">
          {stepDefinition.requiredFields.map((field) => {
            // Check if field should be conditionally shown
            if (field.showWhen) {
              const dependentValue = formData[field.showWhen.field];
              if (dependentValue !== field.showWhen.value) {
                return null; // Don't render this field
              }
            }

            return (
              <FormField
                key={field.fieldId}
                field={field}
                value={formData[field.fieldId]}
                onChange={(value) => handleFieldChange(field.fieldId, value)}
                error={errors[field.fieldId]}
                formData={formData}
              />
            );
          })}
        </div>

        {errors.submit && (
          <div
            className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md"
            role="alert"
          >
            <p className="text-sm text-red-600">{errors.submit}</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center">
        <Button
          type="button"
          onPress={() => {
            if (previousStepId != null && onBack) {
              onBack();
            } else {
              window.history.back();
            }
          }}
          className="px-4 py-2 text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
        >
          Back
        </Button>
        <Button
          type="submit"
          isDisabled={submitStep.isPending}
          className={clsx(
            "px-6 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2",
            submitStep.isPending
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",
          )}
        >
          {submitStep.isPending ? "Submitting..." : "Continue"}
        </Button>
      </div>
    </form>
  );
}
