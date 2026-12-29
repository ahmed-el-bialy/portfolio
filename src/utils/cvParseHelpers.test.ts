import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isGeminiAuthError,
  isGeminiQuotaError,
  resolveGoogleDrivePdfUrl,
  extractStructuredCvJson,
} from './cvParseHelpers';

test('isGeminiQuotaError detects 429 and RESOURCE_EXHAUSTED errors', () => {
  const err429Json = new Error(
    '{"error":{"code":429,"message":"You exceeded your current quota, please check your plan and billing details.","status":"RESOURCE_EXHAUSTED"}}'
  );
  assert.equal(isGeminiQuotaError(err429Json), true);
  assert.equal(isGeminiQuotaError({ status: 429, message: 'Too Many Requests' }), true);
  assert.equal(isGeminiQuotaError({ error: { code: 429, status: 'RESOURCE_EXHAUSTED' } }), true);
  assert.equal(isGeminiQuotaError({ status: 500, message: 'Internal Server Error' }), false);
});

test('isGeminiAuthError detects invalid API key and permission errors', () => {
  assert.equal(isGeminiAuthError({ status: 403, message: 'PERMISSION_DENIED' }), true);
  assert.equal(isGeminiAuthError({ status: 400, message: 'API_KEY_INVALID' }), true);
  assert.equal(isGeminiAuthError({ status: 429, message: 'RESOURCE_EXHAUSTED' }), false);
});

test('resolveGoogleDrivePdfUrl converts Drive share links to direct download links', () => {
  assert.equal(
    resolveGoogleDrivePdfUrl(
      'https://drive.google.com/file/d/1lQMnmyIA100YyXLu4jqFdhWluSeig4Pn/view?usp=drive_link'
    ),
    'https://drive.google.com/uc?export=download&id=1lQMnmyIA100YyXLu4jqFdhWluSeig4Pn'
  );
  assert.equal(
    resolveGoogleDrivePdfUrl('https://example.com/resume.pdf'),
    'https://example.com/resume.pdf'
  );
  assert.equal(resolveGoogleDrivePdfUrl(''), '');
});

test('extractStructuredCvJson parses raw JSON and fenced JSON objects', () => {
  const direct = extractStructuredCvJson('{"name":"Ahmed El-Bialy","title":"Flutter Developer"}');
  assert.equal(direct?.name, 'Ahmed El-Bialy');

  const fenced = extractStructuredCvJson(
    '```json\n{"name":"Ahmed","skills":[{"category":"Mobile","items":["Flutter"]}]}\n```'
  );
  assert.equal(fenced?.name, 'Ahmed');
  assert.equal(Array.isArray(fenced?.skills), true);

  assert.equal(extractStructuredCvJson('not json at all'), null);
});
