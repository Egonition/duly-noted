import ReactMarkdown from 'react-markdown';
import type { Note } from '../types/note';
import { formatDate } from '../utils/formatDate';
import { formatNotePreview } from '../utils/formatNotePreview';
import NoteSelectionArea from './NoteSelectionArea';

type NoteListItemProps = Pick<Note, "id" | "text" | "updatedAt"> & {
  onSelect: (id: string) => void;
};

export default function NoteListItem({ id, text, updatedAt, onSelect }: NoteListItemProps) {
  return (
    <NoteSelectionArea className="noteListItem" onSelect={() => onSelect(id)}>
      <ReactMarkdown
        components={{
          a: ({ children }) => (
            <span className="note-link">
              {children}
            </span>
          ),
        }}
      >
        {formatNotePreview(text)}
      </ReactMarkdown>
      <p className="note-date">Last updated: {formatDate(updatedAt)}</p>
    </NoteSelectionArea>
  );
}
