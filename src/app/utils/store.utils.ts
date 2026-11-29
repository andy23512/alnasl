// localStorage is shared by every project on andy23512.github.io, so each
// project prefixes its keys with its own name.
export function prefixStorageKey(key: string): string {
  return `alnasl-${key}`;
}
