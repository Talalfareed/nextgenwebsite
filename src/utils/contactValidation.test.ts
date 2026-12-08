import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CONTACT_FORM,
  buildContactMailtoUrl,
  validateContactForm,
} from './contactValidation';

test('rejects empty contact form with clear field errors', () => {
  const result = validateContactForm(INITIAL_CONTACT_FORM);
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.errors.parentName);
    assert.ok(result.errors.email);
    assert.ok(result.errors.message);
    assert.equal(result.errors.phone, undefined);
  }
});

test('rejects invalid email, short message, and malformed phone', () => {
  const result = validateContactForm({
    ...INITIAL_CONTACT_FORM,
    parentName: 'Sam',
    email: 'invalid-email',
    phone: 'bad',
    message: 'Hi',
  });
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.equal(result.errors.parentName, undefined);
    assert.ok(result.errors.email);
    assert.ok(result.errors.phone);
    assert.ok(result.errors.message);
  }
});

test('accepts valid contact submission, trims inputs, and generates clean mailto URL', () => {
  const result = validateContactForm({
    parentName: '  Morgan Patel  ',
    email: '  morgan@example.com  ',
    phone: ' (289) 555-0199 ',
    topic: 'Sibling Discount',
    ageDivision: 'Multiple Siblings (Ages 7–15)',
    message: '  Registering two kids aged 9 and 13 for the Winter Break Camp.  ',
    botcheck: '',
  });
  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(result.data.parentName, 'Morgan Patel');
    assert.equal(result.data.email, 'morgan@example.com');
    assert.equal(result.data.phone, '(289) 555-0199');
    const url = buildContactMailtoUrl('nextgenballacademy@gmail.com', result.data);
    assert.ok(url.startsWith('mailto:nextgenballacademy@gmail.com?'));
    assert.ok(url.includes('Sibling%20Discount'));
    assert.ok(url.includes('Morgan%20Patel'));
  }
});
