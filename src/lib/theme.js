import { createStore, readSaved, save } from './store.js';

const STORAGE_KEY = 'mjclasses-theme';
const theme = createStore(readSaved(STORAGE_KEY) === 'dark' ? 'dark' : 'light');

const apply = () => { document.documentElement.dataset.theme = theme.get(); };
apply();

export const useTheme = theme.use;

export function toggleTheme() {
  theme.set(theme.get() === 'dark' ? 'light' : 'dark');
  save(STORAGE_KEY, theme.get());
  apply();
}
