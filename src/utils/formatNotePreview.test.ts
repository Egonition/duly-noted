import { describe, it, expect } from 'vitest';
import { formatNotePreview } from './formatNotePreview';
describe('formatNotePreview', () => {
  it.each(['', '   ', '\n\t'])('uses fallback for blank text %j', text => { expect(formatNotePreview(text)).toBe('No note text'); });
  it('preserves short text including whitespace', () => { expect(formatNotePreview('  Example  ')).toBe('  Example  '); });
  it('preserves exactly 200 characters', () => { const text = 'a'.repeat(200); expect(formatNotePreview(text)).toBe(text); });
  it('truncates longer text', () => { expect(formatNotePreview('a'.repeat(201))).toBe('a'.repeat(200) + '...'); });
  it('trims trailing whitespace at the truncation boundary', () => { expect(formatNotePreview('a'.repeat(199) + ' b')).toBe('a'.repeat(199) + '...'); });
});
