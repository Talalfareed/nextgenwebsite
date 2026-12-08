import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_REGISTRATION_FORM,
  filterFaqItems,
  formatCohortLabel,
  formatFocusLabel,
  formatProgramLabel,
  toggleFaqItem,
  validateRegistrationForm,
} from './registrationValidation';

test('rejects empty registration form with field-specific validation messages', () => {
  const result = validateRegistrationForm(INITIAL_REGISTRATION_FORM);
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.email);
    assert.ok(result.errors.ageGroup);
    assert.ok(result.errors.experienceLevel);
    assert.ok(result.errors.primaryFocus);
  }
});

test('rejects invalid email and malformed phone number', () => {
  const result = validateRegistrationForm({
    fullName: 'Jordan Ellis',
    email: 'not-an-email',
    phone: 'abc',
    programInterest: 'weekly-academy',
    ageGroup: 'ages-12-16',
    experienceLevel: 'bench-player',
    primaryFocus: 'confidence',
    notes: '',
  });
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.errors.email);
    assert.ok(result.errors.phone);
    assert.equal(result.errors.fullName, undefined);
  }
});

test('accepts valid Winter Camp registration input and trims whitespace', () => {
  const result = validateRegistrationForm({
    fullName: '  Jordan Ellis  ',
    email: '  jordan.ellis@example.com  ',
    phone: ' (289) 943-4990 ',
    programInterest: 'winter-camp',
    ageGroup: 'ages-12-16',
    experienceLevel: 'know-basics',
    primaryFocus: 'shooting',
    notes: '  Looking forward to Winter Camp in Pickering.  ',
  });
  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(result.data.fullName, 'Jordan Ellis');
    assert.equal(result.data.email, 'jordan.ellis@example.com');
    assert.equal(result.data.phone, '(289) 943-4990');
    assert.equal(result.data.notes, 'Looking forward to Winter Camp in Pickering.');
    assert.equal(formatCohortLabel(result.data.ageGroup), 'Youth Development (Ages 12–16 · Boys & Girls)');
    assert.equal(formatProgramLabel(result.data.programInterest), 'Winter Camp (Dec 21–24 · 9 AM–12 PM)');
    assert.equal(formatFocusLabel(result.data.primaryFocus), 'Shooting Mechanics');
  }
});

test('allows optional phone number when left blank and formats ages 7-11 cohort', () => {
  const result = validateRegistrationForm({
    fullName: 'Taylor Brooks',
    email: 'taylor@example.com',
    phone: '',
    programInterest: 'weekly-academy',
    ageGroup: 'ages-7-11',
    experienceLevel: 'complete-beginner',
    primaryFocus: 'ball-handling',
    notes: '',
  });
  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(formatCohortLabel(result.data.ageGroup), 'Junior Division (Ages 7–11 · Boys & Girls)');
  }
});

test('toggleFaqItem opens closed item and collapses already-open item', () => {
  assert.equal(toggleFaqItem(null, 'experience'), 'experience');
  assert.equal(toggleFaqItem('experience', 'experience'), null);
  assert.equal(toggleFaqItem('experience', 'structure'), 'structure');
});

test('filterFaqItems returns all items for All and filters strictly by category', () => {
  const sample = [
    { id: '1', category: 'Program & Skill Levels' },
    { id: '2', category: 'Schedule, Location & Parent Viewing' },
    { id: '3', category: 'Program & Skill Levels' },
  ];
  assert.equal(filterFaqItems(sample, 'All').length, 3);
  assert.deepEqual(
    filterFaqItems(sample, 'Program & Skill Levels').map((x) => x.id),
    ['1', '3']
  );
  assert.deepEqual(
    filterFaqItems(sample, 'Registration, Pricing & Community Impact'),
    []
  );
});
