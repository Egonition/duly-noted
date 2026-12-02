import './Tab1.css';
import NoteListPage from '../components/NoteListPage';
import { useNoteContext } from '../context/useNoteContext';

const Tab1: React.FC = () => {
  const { activeNotes } = useNoteContext();


  return <NoteListPage notes={activeNotes} />;
};

export default Tab1;