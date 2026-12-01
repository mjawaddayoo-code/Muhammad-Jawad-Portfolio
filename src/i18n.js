import uiTexts from './uiTexts.js';

// t('key')  or  t('key', { name: 'Ali' }) for texts that contain {name}
export const useT = () => (key, vars) => {
  let s = uiTexts[key] ?? '';
  if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.split(`{${k}}`).join(v ?? ''); });
  return s;
};
