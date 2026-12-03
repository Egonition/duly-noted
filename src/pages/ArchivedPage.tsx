import ArchivedNoteListPage from "../components/ArchivedNoteListPage";
import { useNoteContext } from "../context/useNoteContext";

export default function ArchivedPage() {
  const { archivedNotes } = useNoteContext();
  return <ArchivedNoteListPage notes={archivedNotes} />;
}
