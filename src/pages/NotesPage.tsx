import NoteListPage from '../components/NoteListPage';
import { useNoteContext } from '../context/useNoteContext';

const NotesPage: React.FC = () => {
  const { activeNotes } = useNoteContext();


  return <NoteListPage notes={activeNotes} />;
};

export default NotesPage;