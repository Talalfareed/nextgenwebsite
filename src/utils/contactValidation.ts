export type ContactTopic =
  | 'General Camp Question'
  | 'Age Group & Skill Placement'
  | 'Registration & e-Transfer'
  | 'Sibling Discount'
  | 'Community & Play It Forward';

export type PlayerAgeDivision =
  | 'Foundations (Ages 7–11)'
  | 'Development & IQ (Ages 12–15)'
  | 'Multiple Siblings (Ages 7–15)'
  | 'Not sure yet';

export interface ContactFormInput {
  parentName: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  ageDivision: PlayerAgeDivision;
  message: string;
  botcheck: string;
}

export interface ContactValidationErrors {
  parentName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export interface ValidatedContactSubmission {
  parentName: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  ageDivision: PlayerAgeDivision;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d()\s.-]{7,20}$/;

export const CONTACT_TOPICS: ContactTopic[] = [
  'General Camp Question',
  'Age Group & Skill Placement',
  'Registration & e-Transfer',
  'Sibling Discount',
  'Community & Play It Forward',
];

export const PLAYER_AGE_DIVISIONS: PlayerAgeDivision[] = [
  'Foundations (Ages 7–11)',
  'Development & IQ (Ages 12–15)',
  'Multiple Siblings (Ages 7–15)',
  'Not sure yet',
];

export const INITIAL_CONTACT_FORM: ContactFormInput = {
  parentName: '',
  email: '',
  phone: '',
  topic: 'General Camp Question',
  ageDivision: 'Foundations (Ages 7–11)',
  message: '',
  botcheck: '',
};

export function validateContactForm(
  input: ContactFormInput
):
  | { valid: true; data: ValidatedContactSubmission }
  | { valid: false; errors: ContactValidationErrors } {
  const errors: ContactValidationErrors = {};

  const parentName = input.parentName.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (parentName.length < 2) {
    errors.parentName = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address so we can reply.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (for example, parent@example.com).';
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (message.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters) about how we can help.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      parentName,
      email,
      phone,
      topic: input.topic || 'General Camp Question',
      ageDivision: input.ageDivision || 'Not sure yet',
      message,
    },
  };
}

export function buildContactMailtoUrl(
  recipientEmail: string,
  submission: ValidatedContactSubmission
): string {
  const subject = `[NextGen Website] ${submission.topic} — ${submission.parentName}`;
  const lines = [
    `Name: ${submission.parentName}`,
    `Email: ${submission.email}`,
    submission.phone ? `Phone: ${submission.phone}` : 'Phone: Not provided',
    `Division: ${submission.ageDivision}`,
    `Topic: ${submission.topic}`,
    '',
    'Message:',
    submission.message,
  ];
  const params = new URLSearchParams({
    subject,
    body: lines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
