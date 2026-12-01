import './Tab1.css';
import NoteListPage from '../components/NoteListPage';
import { useNoteContext } from '../context/useNoteContext';

const Tab1: React.FC = () => {
  const { notes } = useNoteContext();

  const activeNotes = notes.filter(note => !note.archived);

  return <NoteListPage notes={activeNotes} />;
};

export default Tab1;