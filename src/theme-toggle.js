import { loadTheme, toggleTheme } from './theme.js';

const root = document.documentElement;
const osPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

root.dataset.theme = loadTheme(localStorage, osPrefersDark());

document.getElementById('theme-toggle').addEventListener('click', () => {
  root.dataset.theme = toggleTheme(localStorage, root.dataset.theme);
});
