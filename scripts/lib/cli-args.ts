/** 아주 작은 인자 파서: `--key value` / `--flag` / 위치 인자. */
export interface ParsedArgs {
  positional: string[];
  options: Record<string, string | true>;
}

export function parseArgs(argv: string[]): ParsedArgs {
  const positional: string[] = [];
  const options: Record<string, string | true> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) { options[key] = next; i++; }
      else options[key] = true;
    } else positional.push(a);
  }
  return { positional, options };
}

export function optString(o: ParsedArgs['options'], key: string): string | undefined {
  const v = o[key];
  return typeof v === 'string' ? v : undefined;
}

export function optNumber(o: ParsedArgs['options'], key: string): number | undefined {
  const v = optString(o, key);
  if (v === undefined) return undefined;
  const n = Number(v);
  if (!Number.isFinite(n)) throw new Error(`--${key} 값은 숫자여야 합니다: "${v}"`);
  return n;
}
