import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { formatDate, formatArchivedDate } from './formatDate';
describe('formatDate', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 2, 12, 0)); });
  afterEach(() => vi.useRealTimers());
  it('formats a recent note relatively', () => { expect(formatDate(new Date(2026, 10, 30, 12).toISOString())).toBe('2 days ago'); });
  it('formats an older note with minutes and date', () => { expect(formatDate(new Date(2026, 10, 20, 13, 5).toISOString())).toBe('1:05 pm on 11/20/2026'); });
  it('uses absolute formatting at exactly seven days', () => { expect(formatDate(new Date(2026, 10, 25, 12).toISOString())).toBe('12:00 pm on 11/25/2026'); });
  it('uses relative formatting just inside seven days', () => { expect(formatDate(new Date(2026, 10, 25, 12, 1).toISOString())).toBe('7 days ago'); });
  it('formats archived dates using the local locale', () => { const date = new Date(2026, 10, 20, 13, 5); expect(formatArchivedDate(date.toISOString())).toBe(date.toLocaleString()); });
});
