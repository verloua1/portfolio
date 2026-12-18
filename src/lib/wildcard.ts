/** Matches whole values, where * stands for any run of characters. */
export function matchesWildcard(value: string, pattern: string): boolean {
  const parts = pattern.trim().split("*");
  if (parts.length === 1) return value === parts[0];

  const first = parts[0];
  const last = parts[parts.length - 1];
  if (value.length < first.length + last.length) return false;
  if (!value.startsWith(first) || !value.endsWith(last)) return false;

  const end = value.length - last.length;
  let position = first.length;
  for (const part of parts.slice(1, -1)) {
    const found = value.indexOf(part, position);
    if (found === -1 || found + part.length > end) return false;
    position = found + part.length;
  }
  return true;
}
