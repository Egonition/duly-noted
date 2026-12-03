import { useNoteContext } from '../context/useNoteContext';
import NoteEditor from './NoteEditor';

export default function NoteEditPage({ noteId }: { noteId?: string | undefined }) {
  const { notes } = useNoteContext();
  const note = notes.find(item => item.id === noteId);
  return <NoteEditor key={noteId === undefined ? 'new' : `edit:${noteId}`} noteId={noteId} note={note} />;
}
