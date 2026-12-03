import { routes } from '../routing/routes';
import { useRef, useState } from 'react';
import PageLayout from './PageLayout';
import EmptyState from './EmptyState';
import NoteQueryStatus from './NoteQueryStatus';
import ErrorMessage from './ErrorMessage';
import ConfirmDialog from './ConfirmDialog';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import type { Note } from "../types/note";
import ArchivedNoteListItem from "./ArchivedNoteListItem";

export default function ArchivedNoteListPage({ notes }: { notes: Note[] }) {
  const { deletePermanently, hasLoaded, loading, queryError } = useNoteContext();
  const navigate = useNavigate();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const { t } = useTranslation();

  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const busy = useRef(false);

  const handleDeleteConfirmed = async () => {
    if (!noteToDelete || busy.current) return;
    busy.current = true;
    setPending(true);
    setError(false);
    try { await deletePermanently(noteToDelete); }
    catch { setError(true); }
    finally { busy.current = false; setPending(false); setNoteToDelete(null); setShowDeleteAlert(false); }
  };

  const handleSelectNote = (noteId: string) => {
    navigate(routes.editNote(noteId));
  };

  const handleDeleteRequest = (id: string) => {
    if (busy.current) return;
    setNoteToDelete(id);
    setShowDeleteAlert(true);
  };

  return (
    <PageLayout title={t("archivedNotesTitle")}>
      <div className="noteListPage">
        <ErrorMessage message={error ? t("deletePermanentlyError") : ""} />
        <NoteQueryStatus />
        {notes.length === 0 ? (
          hasLoaded && !loading && !queryError && <EmptyState message={t("noArchivedNotes")} />
        ) : (
          <div className="note-grid">{notes.map(note => (
            <ArchivedNoteListItem
              key={note.id}
              note={note}
              pending={pending}
              onSelect={handleSelectNote}
              onDelete={handleDeleteRequest}
            />
          ))}</div>
        )}
      </div>

      <ConfirmDialog
        isOpen={showDeleteAlert}
        onDidDismiss={() => setShowDeleteAlert(false)}
        header={t("deletePermanently")}
        message={t("deletePermanentlyConfirm")}
        cancelLabel={t("cancel")}
        confirmLabel={t("deletePermanently")}
        onConfirm={handleDeleteConfirmed}
      />
    </PageLayout>
  );
}
