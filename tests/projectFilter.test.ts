import { describe, expect, it } from 'vitest';
import {
  PROJECT_FILTER_OPTIONS,
  isProjectHighlighted,
  parseProjectFilter,
} from '../src/utils/projectFilter';

describe('PROJECT_FILTER_OPTIONS', () => {
  it('exposes the 4 expected filter options starting with all', () => {
    expect(PROJECT_FILTER_OPTIONS).toEqual([
      { value: 'all', label: 'Todos' },
      { value: 'backend', label: 'Back-End' },
      { value: 'frontend', label: 'Front-End' },
      { value: 'mobile', label: 'Mobile' },
    ]);
  });
});

describe('parseProjectFilter', () => {
  it('accepts valid filter domains', () => {
    expect(parseProjectFilter('all')).toBe('all');
    expect(parseProjectFilter('backend')).toBe('backend');
    expect(parseProjectFilter('frontend')).toBe('frontend');
    expect(parseProjectFilter('mobile')).toBe('mobile');
  });

  it('falls back to all for unknown, empty, or nullish values', () => {
    expect(parseProjectFilter(null)).toBe('all');
    expect(parseProjectFilter(undefined)).toBe('all');
    expect(parseProjectFilter('')).toBe('all');
    expect(parseProjectFilter('devops')).toBe('all');
  });
});

describe('isProjectHighlighted', () => {
  it('highlights all projects when filter is all', () => {
    expect(isProjectHighlighted(['mobile'], 'all')).toBe(true);
    expect(isProjectHighlighted(['backend', 'frontend'], 'all')).toBe(true);
  });

  it('highlights multi-domain projects across any matching domain', () => {
    expect(isProjectHighlighted(['backend', 'frontend'], 'backend')).toBe(true);
    expect(isProjectHighlighted(['backend', 'frontend'], 'frontend')).toBe(true);
    expect(isProjectHighlighted(['backend', 'frontend'], 'mobile')).toBe(false);
  });
});
