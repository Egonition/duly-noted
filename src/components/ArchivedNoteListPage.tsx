import { routes } from '../routing/routes';
import { useState } from 'react';
import PageLayout from './PageLayout';
import EmptyState from './EmptyState';
import ErrorMessage from './ErrorMessage';
import ConfirmDialog from './ConfirmDialog';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import type { Note } from "../types/note";
import ArchivedNoteListItem from "./ArchivedNoteListItem";

export default function ArchivedNoteListPage({ notes }: { notes: Note[] }) {
  const { deletePermanently } = useNoteContext();
  const navigate = useNavigate();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const { t } = useTranslation();

  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const handleDeleteConfirmed = async () => {
    if (!noteToDelete || pending) return;
    setPending(true);
    setError("");
    try { await deletePermanently(noteToDelete); }
    catch { setError("Unable to delete note. Please try again."); }
    finally { setPending(false); setNoteToDelete(null); setShowDeleteAlert(false); }
  };

  const handleSelectNote = (noteId: string) => {
    navigate(routes.editNote(noteId));
  };

  const handleDeleteRequest = (id: string) => {
    setNoteToDelete(id);
    setShowDeleteAlert(true);
  };

  return (
    <PageLayout title={t("archivedNotesTitle")}>
      <ErrorMessage message={error} />
      <div className="noteListPage" style={{ padding: '16px' }}>
        {notes.length === 0 ? (
          <EmptyState message={t("noNotesYet")} />
        ) : (
          notes.map(note => (
            <ArchivedNoteListItem
              key={note.id}
              note={note}
              pending={pending}
              onSelect={handleSelectNote}
              onDelete={handleDeleteRequest}
            />
          ))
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
