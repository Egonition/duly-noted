import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NoteEditorActions from './NoteEditorActions';

function setup(hasSelectedNote: boolean, pending = false) {
  const callbacks = { onSave: vi.fn(), onCancel: vi.fn(), onArchive: vi.fn(), onDelete: vi.fn(), onShare: vi.fn() };
  render(<NoteEditorActions {...callbacks} pending={pending} hasSelectedNote={hasSelectedNote} />);
  return callbacks;
}
describe('NoteEditorActions', () => {
  it('offers only save and cancel for new notes', () => {
    setup(false); expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeEnabled();
  });
  it('offers all five actions for existing notes', () => { setup(true); expect(screen.getAllByRole('button')).toHaveLength(5); });
  it.each([['Save', 'onSave'], ['Cancel', 'onCancel'], ['Archive', 'onArchive'], ['Delete', 'onDelete'], ['Share', 'onShare']] as const)('invokes %s callback', (label, callback) => {
    const callbacks = setup(true); fireEvent.click(screen.getByRole('button', { name: label })); expect(callbacks[callback]).toHaveBeenCalledTimes(1);
  });
  it.each([false, true])('disables every action while pending (existing=%s)', existing => {
    const callbacks = setup(existing, true);
    for (const button of screen.getAllByRole('button')) { expect(button).toBeDisabled(); fireEvent.click(button); }
    for (const callback of Object.values(callbacks)) expect(callback).not.toHaveBeenCalled();
  });
});
