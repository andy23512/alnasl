import { prefixStorageKey } from './store.utils';

describe('prefixStorageKey', () => {
  it('prefixes the key with the project name', () => {
    expect(prefixStorageKey('languageSetting')).toBe('alnasl-languageSetting');
    expect(prefixStorageKey('practiceSetting')).toBe('alnasl-practiceSetting');
  });
});
