import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveTheme } from '../src/theme.js';

test('defaults to OS preference when nothing is saved', () => {
  assert.equal(resolveTheme(null, true), 'dark');
  assert.equal(resolveTheme(null, false), 'light');
});
