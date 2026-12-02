import ArchivedNoteListPage from "../components/ArchivedNoteListPage";
import { useNoteContext } from "../context/useNoteContext";

export default function Tab3() {
  const { archivedNotes } = useNoteContext();
  return <ArchivedNoteListPage notes={archivedNotes} />;
}
