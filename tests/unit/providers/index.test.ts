import { describe, it, expect } from 'vitest';
import { getRegistry, sourceNames } from '../../../src/providers/index.js';

/** Expected registered sources. Keep sorted; update when a provider is added or removed. */
const EXPECTED_SOURCES = [
  'cults3d',
  'myminifactory',
  'polyhaven',
  'polypizza',
  'printables',
  'sketchfab',
  'stlfinder',
  'thangs',
  'thingiverse',
] as const;

const EXPECTED_BROWSE_ONLY = new Set(['cults3d', 'stlfinder']);

describe('getRegistry wiring', () => {
  it('registers exactly the documented sources', () => {
    const providers = getRegistry().getAll();
    const names = providers.map(p => p.name).toSorted();

    expect(names).toEqual([...EXPECTED_SOURCES]);
    expect(names).not.toContain('yeggi');
  });

  it('marks only cults3d and stlfinder as browse-only', () => {
    const providers = getRegistry().getAll();
    const browseOnly = providers.filter(p => p.isBrowseOnly === true).map(p => p.name).toSorted();

    expect(browseOnly).toEqual([...EXPECTED_BROWSE_ONLY].toSorted());
  });

  it('exposes the same names via sourceNames()', () => {
    const fromHelp = sourceNames().split(', ').toSorted();
    expect(fromHelp).toEqual([...EXPECTED_SOURCES]);
  });
});
