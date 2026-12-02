import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NoteSelectionArea from './NoteSelectionArea';

describe('NoteSelectionArea', () => {
  function setup() {
    const onSelect = vi.fn();
    render(<NoteSelectionArea onSelect={onSelect}>Example note</NoteSelectionArea>);
    return { onSelect, area: screen.getByRole('button', { name: 'Example note' }) };
  }
  it('is focusable', () => { const { area } = setup(); area.focus(); expect(area).toHaveFocus(); expect(area).toHaveAttribute('tabindex', '0'); });
  it('selects on click', () => { const { area, onSelect } = setup(); fireEvent.click(area); expect(onSelect).toHaveBeenCalledTimes(1); });
  it.each(['Enter', ' '])('selects and prevents default for key %s', key => {
    const { area, onSelect } = setup();
    expect(fireEvent.keyDown(area, { key, cancelable: true })).toBe(false);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
  it.each(['Enter', ' '])('ignores repeated key %s', key => {
    const { area, onSelect } = setup(); fireEvent.keyDown(area, { key, repeat: true }); expect(onSelect).not.toHaveBeenCalled();
  });
  it('ignores unrelated keys', () => { const { area, onSelect } = setup(); fireEvent.keyDown(area, { key: 'Escape' }); expect(onSelect).not.toHaveBeenCalled(); });
});
