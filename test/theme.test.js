import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveTheme, loadTheme, saveTheme, toggleTheme } from '../src/theme.js';

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

test('defaults to OS preference when nothing is saved', () => {
  assert.equal(resolveTheme(null, true), 'dark');
  assert.equal(resolveTheme(null, false), 'light');
});

test('a saved choice overrides the OS', () => {
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
});

test('a saved theme persists across load', () => {
  const storage = memoryStorage();
  saveTheme(storage, 'dark');
  assert.equal(loadTheme(storage, false), 'dark');
});

test('a corrupt saved value falls back to the OS default', () => {
  const storage = memoryStorage({ theme: 'purple' });
  assert.equal(loadTheme(storage, true), 'dark');
  assert.equal(loadTheme(storage, false), 'light');
});

test('toggling flips the theme and saves it', () => {
  const storage = memoryStorage();
  assert.equal(toggleTheme(storage, 'light'), 'dark');
  assert.equal(loadTheme(storage, false), 'dark');
  assert.equal(toggleTheme(storage, 'dark'), 'light');
  assert.equal(loadTheme(storage, true), 'light');
});
