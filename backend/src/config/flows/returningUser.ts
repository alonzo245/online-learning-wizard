import { FlowDefinition } from "../../models/flow";

export const returningUserFlow: FlowDefinition = {
  flowId: "returning-user",
  name: "Returning User",
  description: "Welcome back! Resume your onboarding or explore new features",
  steps: [
    {
      stepId: "login-detected",
      name: "Welcome Back",
      description: "Welcome back! We detected your login",
      requiredFields: [
        {
          fieldId: "welcomeMessage",
          type: "textarea",
          label: "Welcome Message",
          required: false,
          helpText:
            "Welcome back! You can resume your onboarding or skip to your dashboard.",
        },
      ],
    },
    {
      stepId: "incomplete-steps",
      name: "Incomplete Steps",
      description: "Review and complete any incomplete onboarding steps",
      requiredFields: [
        {
          fieldId: "resumeOnboarding",
          type: "select",
          label: "Resume Onboarding",
          required: false,
          options: [
            { value: "yes", label: "Yes, resume onboarding" },
            { value: "skip", label: "Skip to dashboard" },
          ],
          helpText:
            "You have incomplete onboarding steps. Would you like to complete them now?",
        },
      ],
    },
    {
      stepId: "whats-new-tour",
      name: "What's New Tour",
      description: "Explore new features and updates",
      requiredFields: [
        {
          fieldId: "tourCompleted",
          type: "checkbox",
          label: 'I have completed the "What\'s New" tour',
          required: false,
          helpText: "Take a tour to see what's new since your last visit",
        },
      ],
    },
  ],
};
