import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_BRAND,
  CAMP_SESSIONS,
  PRIMARY_CAMP,
  getCampSessionById,
} from './academyData';

test('prioritizes Second Camp (Dec 28-31) first while keeping Camp 1 (Dec 21-24)', () => {
  assert.equal(CAMP_SESSIONS.length, 2);
  assert.equal(PRIMARY_CAMP.id, 'camp-2');
  assert.equal(PRIMARY_CAMP.shortDates, 'Dec 28–31');
  assert.equal(PRIMARY_CAMP.registrationFormUrl, 'https://forms.gle/p2SpfztMjrLPcMCRA');
  assert.equal(ACADEMY_BRAND.registrationFormUrl, 'https://forms.gle/p2SpfztMjrLPcMCRA');

  const camp1 = getCampSessionById('camp-1');
  assert.equal(camp1.id, 'camp-1');
  assert.equal(camp1.shortDates, 'Dec 21–24');
  assert.equal(camp1.registrationFormUrl, 'https://forms.gle/2c77mAtb41YGPy3m6');
});

test('both camp sessions point to distinct posters and Google Form links', () => {
  const [secondCamp, firstCamp] = CAMP_SESSIONS;
  assert.notEqual(secondCamp.posterSrc, firstCamp.posterSrc);
  assert.notEqual(secondCamp.registrationFormUrl, firstCamp.registrationFormUrl);
  assert.equal(secondCamp.posterSrc, '/assets/aistudio/image_daa6cd9b.png');
  assert.equal(firstCamp.posterSrc, '/assets/aistudio/image_0260e8e6.png');
});
