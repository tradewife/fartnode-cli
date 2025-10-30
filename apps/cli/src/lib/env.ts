export function resolveEnvRef(val?: string): string | undefined {
  if (!val) return undefined;
  const m = /^env:(.+)$/.exec(val);
  return m ? process.env[m[1]] : val;
}
