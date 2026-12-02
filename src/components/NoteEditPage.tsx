import { useNoteContext } from '../context/useNoteContext';
import NoteEditor from './NoteEditor';

export default function NoteEditPage() {
  const { selection, selectedNote } = useNoteContext();
  const key = selection.mode === "edit" ? `edit:${selection.noteId}` : selection.mode;
  return <NoteEditor key={key} initialText={selectedNote?.text ?? ""} />;
}
