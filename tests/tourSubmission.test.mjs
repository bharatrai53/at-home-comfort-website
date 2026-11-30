import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildTourSubmission, SMS_DISCLOSURE, SMS_DISCLOSURE_VERSION, TOUR_SOURCE } from '../src/lib/tourSubmission.mjs';

const fields = { name: 'Test visitor', email: 'visitor@example.com', phone: '9255550100', relationship: 'Family', message: 'Tour inquiry' };
test('a tour request can be submitted without consenting to SMS', () => {
  const body = buildTourSubmission(fields, false);
  assert.equal(body.get('sms-consent'), 'no');
  for (const [key, value] of Object.entries(fields)) assert.equal(body.get(key), value);
});
test('only an explicit checkbox opt-in records consent', () => {
  assert.equal(buildTourSubmission(fields, true).get('sms-consent'), 'yes');
  for (const value of [undefined, null, '', 'false', 'true', 1]) assert.equal(buildTourSubmission(fields, value).get('sms-consent'), 'no');
});
test('consent evidence includes the presented disclosure and version', () => {
  for (const consent of [true, false]) {
    const body = buildTourSubmission(fields, consent);
    assert.equal(body.get('sms-disclosure-text'), SMS_DISCLOSURE);
    assert.equal(body.get('sms-disclosure-version'), SMS_DISCLOSURE_VERSION);
    assert.equal(body.get('form-source'), TOUR_SOURCE);
  }
});
test('Netlify detection form declares every submitted field', () => {
  const html = readFileSync(new URL('../public/tour-form.html', import.meta.url), 'utf8');
  for (const key of buildTourSubmission(fields, true).keys()) assert.ok(html.includes(`name="${key}"`), key);
});
