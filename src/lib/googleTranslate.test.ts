import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGoogTransCookieValue,
  filterLanguages,
  getDefaultLanguageList,
  getLanguageMeta,
  mergeWithGoogleOptions,
  normalizeLanguageCode,
  parseGoogTransCookie,
} from './googleTranslate.ts';

test('normalizeLanguageCode maps legacy Google Translate codes and casing', () => {
  assert.equal(normalizeLanguageCode('iw'), 'he');
  assert.equal(normalizeLanguageCode('jw'), 'jv');
  assert.equal(normalizeLanguageCode('fil'), 'tl');
  assert.equal(normalizeLanguageCode('zh-cn'), 'zh-CN');
  assert.equal(normalizeLanguageCode('zh-hant'), 'zh-TW');
  assert.equal(normalizeLanguageCode('en-GB'), 'en');
  assert.equal(normalizeLanguageCode(''), 'es');
});

test('getLanguageMeta attaches crisp flag codes including Spain regional languages', () => {
  assert.equal(getLanguageMeta('es').flagCode, 'es');
  assert.equal(getLanguageMeta('en').flagCode, 'gb');
  assert.equal(getLanguageMeta('ca').flagCode, 'es-ct');
  assert.equal(getLanguageMeta('eu').flagCode, 'es-pv');
  assert.equal(getLanguageMeta('gl').flagCode, 'es-ga');
  assert.equal(getLanguageMeta('ar').flagCode, 'arab');
  assert.equal(getLanguageMeta('eo').flagCode, 'un');
  assert.equal(getLanguageMeta('tlh').flagCode, 'klingon');
  assert.equal(getLanguageMeta('tlh').label, 'Klingon (tlhIngan Hol)');
  assert.equal(normalizeLanguageCode('klingon'), 'tlh');
  assert.equal(normalizeLanguageCode('tlh-Latn'), 'tlh');
  assert.equal(getLanguageMeta('xx-unknown', 'Klingon').flagCode, null);
  assert.equal(getLanguageMeta('xx-unknown', 'klingon').label, 'Klingon');
});

test('mergeWithGoogleOptions preserves all Google options with Spanish pinned first and Klingon retained', () => {
  const merged = mergeWithGoogleOptions([
    { code: 'zu', label: 'zulú' },
    { code: 'en', label: 'inglés' },
    { code: 'iw', label: 'hebreo' },
    { code: 'ca', label: 'catalán' },
    { code: 'new-lang', label: 'idioma nuevo' },
  ]);

  assert.equal(merged[0].code, 'es');
  assert.equal(merged[0].flagCode, 'es');
  assert.ok(merged.some((l) => l.code === 'en' && l.flagCode === 'gb'));
  assert.ok(merged.some((l) => l.code === 'iw' && l.flagCode === 'il'));
  assert.ok(merged.some((l) => l.code === 'ca' && l.flagCode === 'es-ct'));
  assert.ok(merged.some((l) => l.code === 'tlh' && l.flagCode === 'klingon'));
  assert.ok(merged.some((l) => l.code === 'new-lang' && l.label === 'Idioma nuevo'));
});

test('filterLanguages searches without accents across Spanish name, native name, and code', () => {
  const list = getDefaultLanguageList();
  assert.ok(filterLanguages(list, 'arabe').some((l) => l.code === 'ar'));
  assert.ok(filterLanguages(list, 'ingles').some((l) => l.code === 'en'));
  assert.ok(filterLanguages(list, 'deutsch').some((l) => l.code === 'de'));
  assert.ok(filterLanguages(list, 'ja').some((l) => l.code === 'ja'));
  assert.equal(filterLanguages(list, '   ').length, list.length);
});

test('googtrans cookie parsing and building handle Spanish reset cleanly', () => {
  assert.equal(buildGoogTransCookieValue('en'), '/es/en');
  assert.equal(buildGoogTransCookieValue('zh-CN'), '/es/zh-CN');
  assert.equal(buildGoogTransCookieValue('es'), '');
  assert.equal(parseGoogTransCookie('foo=bar; googtrans=/es/fr; baz=1'), 'fr');
  assert.equal(parseGoogTransCookie('googtrans=%2Fes%2Fzh-CN'), 'zh-CN');
  assert.equal(parseGoogTransCookie('foo=bar'), 'es');
});
