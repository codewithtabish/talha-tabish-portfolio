// Shared by the client form and the server action (no "server-only" here).

export const PROJECT_TYPES = [
  "Website Development",
  "Mobile Application",
  "AI & Intelligent Applications",
  "Digital Product Development",
  "API & Backend Engineering",
  "Other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactFieldName =
  | "name"
  | "email"
  | "subject"
  | "projectType"
  | "message";

export type ContactFormValues = Record<ContactFieldName, string>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactFieldName, string>>;
  /** Echoed back so the form keeps what the visitor typed after an error. */
  values: ContactFormValues;
};

export const EMPTY_CONTACT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  projectType: PROJECT_TYPES[0],
  message: "",
};

export const INITIAL_CONTACT_STATE: ContactFormState = {
  status: "idle",
  values: EMPTY_CONTACT_VALUES,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactValues(
  values: ContactFormValues,
): Partial<Record<ContactFieldName, string>> {
  const errors: Partial<Record<ContactFieldName, string>> = {};
  const L = CONTACT_LIMITS;

  if (values.name.length < L.nameMin || values.name.length > L.nameMax) {
    errors.name = `Please enter your name (${L.nameMin}-${L.nameMax} characters).`;
  }

  if (!EMAIL_PATTERN.test(values.email) || values.email.length > L.emailMax) {
    errors.email = "Please enter a valid email address.";
  }

  if (
    values.subject.length < L.subjectMin ||
    values.subject.length > L.subjectMax
  ) {
    errors.subject = `Please add a subject (${L.subjectMin}-${L.subjectMax} characters).`;
  }

  if (!(PROJECT_TYPES as readonly string[]).includes(values.projectType)) {
    errors.projectType = "Please choose a project type.";
  }

  if (
    values.message.length < L.messageMin ||
    values.message.length > L.messageMax
  ) {
    errors.message = `Your message should be ${L.messageMin}-${L.messageMax} characters.`;
  }

  return errors;
}