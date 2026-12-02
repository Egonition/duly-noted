import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import type { ReactNode } from 'react';
import { makeNote } from '../stories/noteFixtures';
import ArchivedNoteListItem from './ArchivedNoteListItem';

vi.mock('@ionic/react', () => ({ IonButton: ({ children, disabled, onClick }: { children: ReactNode; disabled: boolean; onClick: () => void }) => <button disabled={disabled} onClick={onClick}>{children}</button> }));
const note = { ...makeNote('1', 'Archived example'), archived: true };
function setup(pending = false) {
  const onSelect = vi.fn(); const onDelete = vi.fn();
  render(<ArchivedNoteListItem note={note} pending={pending} onSelect={onSelect} onDelete={onDelete} />);
  return { onSelect, onDelete };
}
describe('ArchivedNoteListItem', () => {
  it('renders text and timestamp', () => { setup(); expect(screen.getByText(note.text)).toBeInTheDocument(); expect(screen.getByText(new Date(note.updatedAt).toLocaleString())).toBeInTheDocument(); });
  it('selects the note without deleting it', () => { const { onSelect, onDelete } = setup(); fireEvent.click(screen.getByText(note.text)); expect(onSelect).toHaveBeenCalledWith('1'); expect(onDelete).not.toHaveBeenCalled(); });
  it('requests deletion without selecting the note', () => { const { onSelect, onDelete } = setup(); fireEvent.click(screen.getByRole('button', { name: /delete permanently/i })); expect(onDelete).toHaveBeenCalledWith('1'); expect(onSelect).not.toHaveBeenCalled(); });
  it('disables deletion while pending', () => { const { onDelete } = setup(true); const button = screen.getByRole('button', { name: /delete permanently/i }); expect(button).toBeDisabled(); fireEvent.click(button); expect(onDelete).not.toHaveBeenCalled(); });
});
