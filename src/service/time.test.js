import { describe, expect, it } from 'vitest';
import { timeAgo } from './time';

const now = Date.parse('2026-12-09T12:00:00Z');

describe('timeAgo', () => {
  it.each([
    ['2026-12-09T11:59:30Z', 'now'],
    ['2026-12-09T09:00:00Z', '3 hours ago'],
    ['2026-12-08T11:00:00Z', 'yesterday'],
    ['2026-11-01T12:00:00Z', 'last month'],
    ['2024-12-09T12:00:00Z', '2 years ago'],
  ])('%s -> %s', (timestamp, expected) => {
    expect(timeAgo(timestamp, now)).toBe(expected);
  });

  it('returns an empty string for an invalid date', () => {
    expect(timeAgo('nope', now)).toBe('');
  });
});
