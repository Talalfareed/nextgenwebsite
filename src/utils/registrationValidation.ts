export type AgeGroup = 'ages-7-11' | 'ages-12-16' | 'high-school' | 'adult-rec';
export type ExperienceLevel = 'complete-beginner' | 'know-basics' | 'bench-player' | 'returning-adult';
export type ProgramInterest = 'winter-camp' | 'weekly-academy';
export type PrimaryFocus =
  | 'shooting'
  | 'ball-handling'
  | 'footwork'
  | 'game-iq'
  | 'defense'
  | 'confidence';

export interface RegistrationFormInput {
  fullName: string;
  email: string;
  phone: string;
  programInterest: ProgramInterest;
  ageGroup: AgeGroup | '';
  experienceLevel: ExperienceLevel | '';
  primaryFocus: PrimaryFocus | '';
  notes: string;
}

export interface RegistrationValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  ageGroup?: string;
  experienceLevel?: string;
  primaryFocus?: string;
}

export interface ValidatedRegistration {
  fullName: string;
  email: string;
  phone: string;
  programInterest: ProgramInterest;
  ageGroup: AgeGroup;
  experienceLevel: ExperienceLevel;
  primaryFocus: PrimaryFocus;
  notes: string;
  submittedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d()\s.-]{7,20}$/;

export const INITIAL_REGISTRATION_FORM: RegistrationFormInput = {
  fullName: '',
  email: '',
  phone: '',
  programInterest: 'weekly-academy',
  ageGroup: '',
  experienceLevel: '',
  primaryFocus: '',
  notes: '',
};

export function validateRegistrationForm(
  input: RegistrationFormInput
): { valid: true; data: ValidatedRegistration } | { valid: false; errors: RegistrationValidationErrors } {
  const errors: RegistrationValidationErrors = {};

  const fullName = input.fullName.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const notes = input.notes.trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter the parent/guardian or player full name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter an email address so a coach can follow up.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (for example, parent@example.com).';
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!input.ageGroup) {
    errors.ageGroup = 'Please select an age group cohort.';
  }

  if (!input.experienceLevel) {
    errors.experienceLevel = 'Please select the current comfort level on the court.';
  }

  if (!input.primaryFocus) {
    errors.primaryFocus = 'Please choose what you want to work on first.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phone,
      programInterest: input.programInterest || 'weekly-academy',
      ageGroup: input.ageGroup as AgeGroup,
      experienceLevel: input.experienceLevel as ExperienceLevel,
      primaryFocus: input.primaryFocus as PrimaryFocus,
      notes,
      submittedAt: new Date().toISOString(),
    },
  };
}

export function formatCohortLabel(ageGroup: AgeGroup): string {
  switch (ageGroup) {
    case 'ages-7-11':
      return 'Junior Division (Ages 7–11 · Boys & Girls)';
    case 'ages-12-16':
      return 'Youth Development (Ages 12–16 · Boys & Girls)';
    case 'high-school':
      return 'High School Prep (Ages 16–18)';
    case 'adult-rec':
      return 'Adult Beginners & Rec (18+)';
  }
}

export function formatProgramLabel(program: ProgramInterest): string {
  return program === 'winter-camp'
    ? 'Winter Camp (Dec 21–24 · 9 AM–12 PM)'
    : 'Year-Round Skill Academy';
}

export function formatFocusLabel(focus: PrimaryFocus): string {
  switch (focus) {
    case 'shooting':
      return 'Shooting Mechanics';
    case 'ball-handling':
      return 'Ball Handling';
    case 'footwork':
      return 'Footwork & Balance';
    case 'game-iq':
      return 'Game IQ & Spacing';
    case 'defense':
      return 'On-Ball & Team Defense';
    case 'confidence':
      return 'Composure & Confidence';
  }
}

export function toggleFaqItem(currentOpenId: string | null, clickedId: string): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

export function filterFaqItems<T extends { category: string }>(
  items: readonly T[],
  category: string
): T[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
