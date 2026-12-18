const KEY = 'theme';
const isTheme = (v) => v === 'light' || v === 'dark';

export function resolveTheme(saved, osPrefersDark) {
  if (isTheme(saved)) return saved;
  return osPrefersDark ? 'dark' : 'light';
}

export function loadTheme(storage, osPrefersDark) {
  return resolveTheme(storage.getItem(KEY), osPrefersDark);
}

export function saveTheme(storage, theme) {
  storage.setItem(KEY, theme);
}
