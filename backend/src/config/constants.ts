// Common option lists shared across all LMS flows

export const COUNTRIES = [
  { value: 'US', label: 'United States' },
  { value: 'AF', label: 'Afghanistan' },
  { value: 'AL', label: 'Albania' },
  { value: 'DZ', label: 'Algeria' },
  { value: 'AR', label: 'Argentina' },
  { value: 'AU', label: 'Australia' },
  { value: 'AT', label: 'Austria' },
  { value: 'BD', label: 'Bangladesh' },
  { value: 'BE', label: 'Belgium' },
  { value: 'BR', label: 'Brazil' },
  { value: 'BG', label: 'Bulgaria' },
  { value: 'CA', label: 'Canada' },
  { value: 'CL', label: 'Chile' },
  { value: 'CN', label: 'China' },
  { value: 'CO', label: 'Colombia' },
  { value: 'CR', label: 'Costa Rica' },
  { value: 'HR', label: 'Croatia' },
  { value: 'CZ', label: 'Czech Republic' },
  { value: 'DK', label: 'Denmark' },
  { value: 'EG', label: 'Egypt' },
  { value: 'FI', label: 'Finland' },
  { value: 'FR', label: 'France' },
  { value: 'DE', label: 'Germany' },
  { value: 'GR', label: 'Greece' },
  { value: 'GT', label: 'Guatemala' },
  { value: 'HN', label: 'Honduras' },
  { value: 'HK', label: 'Hong Kong' },
  { value: 'HU', label: 'Hungary' },
  { value: 'IS', label: 'Iceland' },
  { value: 'IN', label: 'India' },
  { value: 'ID', label: 'Indonesia' },
  { value: 'IE', label: 'Ireland' },
  { value: 'IL', label: 'Israel' },
  { value: 'IT', label: 'Italy' },
  { value: 'JP', label: 'Japan' },
  { value: 'KE', label: 'Kenya' },
  { value: 'MY', label: 'Malaysia' },
  { value: 'MX', label: 'Mexico' },
  { value: 'MA', label: 'Morocco' },
  { value: 'NL', label: 'Netherlands' },
  { value: 'NZ', label: 'New Zealand' },
  { value: 'NG', label: 'Nigeria' },
  { value: 'NO', label: 'Norway' },
  { value: 'PK', label: 'Pakistan' },
  { value: 'PA', label: 'Panama' },
  { value: 'PE', label: 'Peru' },
  { value: 'PH', label: 'Philippines' },
  { value: 'PL', label: 'Poland' },
  { value: 'PT', label: 'Portugal' },
  { value: 'PR', label: 'Puerto Rico' },
  { value: 'RO', label: 'Romania' },
  { value: 'RU', label: 'Russia' },
  { value: 'SA', label: 'Saudi Arabia' },
  { value: 'SG', label: 'Singapore' },
  { value: 'ZA', label: 'South Africa' },
  { value: 'KR', label: 'South Korea' },
  { value: 'ES', label: 'Spain' },
  { value: 'SE', label: 'Sweden' },
  { value: 'CH', label: 'Switzerland' },
  { value: 'TW', label: 'Taiwan' },
  { value: 'TH', label: 'Thailand' },
  { value: 'TR', label: 'Turkey' },
  { value: 'UA', label: 'Ukraine' },
  { value: 'AE', label: 'United Arab Emirates' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'VE', label: 'Venezuela' },
  { value: 'VN', label: 'Vietnam' }
];

export const US_STATES = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' },
  { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' },
  { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' },
  { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' },
  { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' },
  { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' },
  { value: 'WY', label: 'Wyoming' }
];

export const TERMS_ACCEPTANCE_OPTIONS = [
  { value: 'yes', label: 'I accept the Terms & Conditions' },
  { value: 'no', label: 'I do not accept' }
];

export const KYC_ID_TYPE_OPTIONS = [
  { value: 'drivers-license', label: "Driver's License" },
  { value: 'passport', label: 'Passport' },
  { value: 'state-id', label: 'State ID' }
];

export const YES_NO_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' }
];

// LMS-specific constants

export const ROLE_OPTIONS = [
  { value: 'teacher', label: 'Teacher' },
  { value: 'student', label: 'Student' },
  { value: 'admin', label: 'Admin' },
  { value: 'guest', label: 'Guest' }
];

export const LOCATION_OPTIONS = [
  { value: 'US', label: 'United States' },
  { value: 'non-US', label: 'Outside United States' }
];

export const TEACHING_CONTEXT_OPTIONS = [
  { value: 'k12', label: 'K-12' },
  { value: 'higher-ed', label: 'Higher Education' },
  { value: 'tutoring', label: 'Tutoring' },
  { value: 'corporate', label: 'Corporate Training' }
];

export const LEARNING_CONTEXT_OPTIONS = [
  { value: 'k12', label: 'K-12' },
  { value: 'college', label: 'College' },
  { value: 'test-prep', label: 'Test Prep' },
  { value: 'self-learning', label: 'Self-Learning' }
];

export const SUBJECT_OPTIONS = [
  { value: 'math', label: 'Mathematics' },
  { value: 'science', label: 'Science' },
  { value: 'english', label: 'English' },
  { value: 'history', label: 'History' },
  { value: 'social-studies', label: 'Social Studies' },
  { value: 'art', label: 'Art' },
  { value: 'music', label: 'Music' },
  { value: 'physical-education', label: 'Physical Education' },
  { value: 'foreign-language', label: 'Foreign Language' },
  { value: 'computer-science', label: 'Computer Science' },
  { value: 'business', label: 'Business' },
  { value: 'other', label: 'Other' }
];

export const GRADE_LEVEL_OPTIONS = [
  { value: 'elementary', label: 'Elementary (K-5)' },
  { value: 'middle', label: 'Middle School (6-8)' },
  { value: 'high-school', label: 'High School (9-12)' },
  { value: 'college', label: 'College/University' }
];

export const COURSE_INTENT_OPTIONS = [
  { value: 'free-only', label: 'Free courses only' },
  { value: 'paid-now', label: 'Paid courses now' },
  { value: 'paid-later', label: 'Paid courses later' }
];

export const PAYOUT_METHOD_OPTIONS_US = [
  { value: 'ach', label: 'ACH' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'stripe', label: 'Stripe' }
];

export const PAYOUT_METHOD_OPTIONS_NON_US = [
  { value: 'iban', label: 'IBAN' },
  { value: 'swift', label: 'SWIFT' },
  { value: 'paypal', label: 'PayPal' }
];

export const PAYMENT_METHOD_OPTIONS = [
  { value: 'card', label: 'Credit/Debit Card' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'apple-pay', label: 'Apple Pay' }
];

export const GRADING_SYSTEM_OPTIONS = [
  { value: 'a-f', label: 'A-F Letter Grades' },
  { value: 'percentage', label: 'Percentage (0-100%)' },
  { value: 'pass-fail', label: 'Pass/Fail' },
  { value: 'numeric', label: 'Numeric (0-10 or 0-20)' }
];

export const COMPLIANCE_OPTIONS = [
  { value: 'ferpa', label: 'FERPA (Family Educational Rights and Privacy Act)' },
  { value: 'coppa', label: 'COPPA (Children\'s Online Privacy Protection Act)' },
  { value: 'gdpr', label: 'GDPR (General Data Protection Regulation)' },
  { value: 'accessibility', label: 'Accessibility Compliance' }
];

export const STUDENT_ACCESS_OPTIONS = [
  { value: 'email-invite', label: 'Email Invitation' },
  { value: 'class-code', label: 'Class Code' },
  { value: 'sis-integration', label: 'SIS Integration' }
];

export const ORGANIZATION_TYPE_OPTIONS = [
  { value: 'school', label: 'School' },
  { value: 'university', label: 'University' },
  { value: 'training-center', label: 'Training Center' },
  { value: 'corporate', label: 'Corporate' }
];

export const BILLING_MODEL_OPTIONS = [
  { value: 'institution-pays', label: 'Institution pays' },
  { value: 'students-pay-individually', label: 'Students pay individually' }
];

export const TIMEZONE_OPTIONS = [
  { value: 'UTC', label: 'UTC' },
  { value: 'EST', label: 'Eastern Time (EST)' },
  { value: 'PST', label: 'Pacific Time (PST)' },
  { value: 'CST', label: 'Central Time (CST)' },
  { value: 'MST', label: 'Mountain Time (MST)' },
  { value: 'GMT', label: 'Greenwich Mean Time (GMT)' },
  { value: 'CET', label: 'Central European Time (CET)' },
  { value: 'JST', label: 'Japan Standard Time (JST)' },
  { value: 'AEST', label: 'Australian Eastern Standard Time (AEST)' }
];

export const DATE_FORMAT_OPTIONS = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
];

export const CURRENCY_OPTIONS = [
  { value: 'USD', label: 'US Dollar (USD)' },
  { value: 'EUR', label: 'Euro (EUR)' },
  { value: 'GBP', label: 'British Pound (GBP)' },
  { value: 'JPY', label: 'Japanese Yen (JPY)' },
  { value: 'CAD', label: 'Canadian Dollar (CAD)' },
  { value: 'AUD', label: 'Australian Dollar (AUD)' },
  { value: 'CNY', label: 'Chinese Yuan (CNY)' },
  { value: 'INR', label: 'Indian Rupee (INR)' }
];

export const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'zh', label: 'Chinese' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'ar', label: 'Arabic' }
];
