import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "LMS online-learning-wizard API",
      version: "1.0.0",
      description:
        "Backend-driven onboarding flow API for Learning Management System (teachers and students)",
    },
    servers: [
      {
        url: "http://localhost:3001",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        CustomerAttributes: {
          type: "object",
          required: ["role"],
          properties: {
            role: {
              type: "string",
              enum: ["teacher", "student", "admin", "guest"],
              description: "User role in the LMS",
            },
            location: {
              type: "string",
              enum: ["US", "non-US"],
              description: "User location (US or outside US)",
            },
            dateOfBirth: {
              type: "string",
              format: "date",
              description: "Date of birth in ISO format (YYYY-MM-DD)",
            },
            age: {
              type: "number",
              description: "Age calculated from dateOfBirth",
            },
            isMinor: {
              type: "boolean",
              description: "Whether the user is under 18 (derived from age)",
            },
            partnerId: {
              type: "string",
              nullable: true,
              description:
                "Partner identifier for future SSO/integration support",
            },
          },
        },
        FlowResult: {
          type: "object",
          properties: {
            flowId: {
              type: "string",
              description: "Unique flow instance identifier",
            },
            initialStepId: {
              type: "string",
              description: "ID of the first step in the flow",
            },
            flowMetadata: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  description: "Flow name",
                },
                description: {
                  type: "string",
                  description: "Flow description",
                },
                totalSteps: {
                  type: "number",
                  description: "Total number of steps in the flow",
                },
              },
            },
          },
        },
        FieldDefinition: {
          type: "object",
          properties: {
            fieldId: {
              type: "string",
              description: "Unique field identifier",
            },
            type: {
              type: "string",
              enum: [
                "text",
                "email",
                "tel",
                "date",
                "select",
                "file",
                "textarea",
                "number",
                "checkbox",
              ],
              description: "Field type",
            },
            label: {
              type: "string",
              description: "Field label",
            },
            placeholder: {
              type: "string",
              description: "Placeholder text",
            },
            helpText: {
              type: "string",
              description: "Help text for the field",
            },
            required: {
              type: "boolean",
              description: "Whether the field is required",
            },
            pattern: {
              type: "string",
              description: "Validation pattern (regex)",
            },
            validationMessage: {
              type: "string",
              description: "Custom validation error message",
            },
            minLength: {
              type: "number",
              description: "Minimum length",
            },
            maxLength: {
              type: "number",
              description: "Maximum length",
            },
            options: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  value: { type: "string" },
                  label: { type: "string" },
                },
              },
              description: "Options for select fields",
            },
          },
        },
        StepDefinition: {
          type: "object",
          properties: {
            stepId: {
              type: "string",
              description: "Unique step identifier",
            },
            name: {
              type: "string",
              description: "Step name",
            },
            description: {
              type: "string",
              description: "Step description",
            },
            requiredFields: {
              type: "array",
              items: { $ref: "#/components/schemas/FieldDefinition" },
              description: "Required fields for this step",
            },
            submittedData: {
              type: "object",
              additionalProperties: true,
              description: "Previously submitted data (for resume)",
            },
          },
        },
        StepSubmissionResult: {
          type: "object",
          properties: {
            isValid: {
              type: "boolean",
              description: "Whether the submission is valid",
            },
            errors: {
              type: "object",
              additionalProperties: { type: "string" },
              description: "Validation errors by field ID",
            },
            nextStepId: {
              type: "string",
              nullable: true,
              description: "ID of the next step (null if flow is complete)",
            },
            flowState: {
              type: "object",
              properties: {
                currentStepId: {
                  type: "string",
                  description: "Current step ID",
                },
                completedSteps: {
                  type: "array",
                  items: { type: "string" },
                  description: "List of completed step IDs",
                },
              },
            },
          },
        },
        FlowState: {
          type: "object",
          properties: {
            flowId: {
              type: "string",
              description: "Flow instance identifier",
            },
            currentStepId: {
              type: "string",
              description: "Current step ID",
            },
            completedSteps: {
              type: "array",
              items: { type: "string" },
              description: "List of completed step IDs",
            },
            submittedData: {
              type: "object",
              additionalProperties: {
                type: "object",
                additionalProperties: true,
              },
              description: "Submitted data by step ID",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Flow creation timestamp",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Flow last update timestamp",
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            error: {
              type: "string",
              description: "Error message",
            },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            token: {
              type: "string",
              description: "JWT authentication token",
            },
            user: {
              type: "object",
              properties: {
                id: {
                  type: "number",
                },
                email: {
                  type: "string",
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
