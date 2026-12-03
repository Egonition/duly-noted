import "../theme/variables.css";
import type { ReactNode } from 'react';

interface NoteSelectionAreaProps {
  children: ReactNode;
  className?: string;
  onSelect: () => void;
}

export default function NoteSelectionArea({ children, className, onSelect }: NoteSelectionAreaProps) {
  return (
    <div
      className={`note-selection ${className ?? ""}`}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) onSelect();
        }
      }}
    >
      {children}
    </div>
  );
}
