// "Value | Label" list lines coming from the backend -> ['Value', 'Label']
export const pair = (line = '') => {
  const i = line.indexOf('|');
  return i === -1 ? [line.trim(), ''] : [line.slice(0, i).trim(), line.slice(i + 1).trim()];
};
