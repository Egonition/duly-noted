import "../theme/variables.css";
import type { Note } from '../types/note';
import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';
import ErrorMessage from './ErrorMessage';
import RouteStatus from './RouteStatus';
import { useNoteContext } from '../context/useNoteContext';
import { useTranslation } from 'react-i18next';
import { useNoteEditor } from '../hooks/useNoteEditor';
import NoteEditorActions from './NoteEditorActions';

export default function NoteEditor({ noteId, note }: { noteId: string | undefined; note: Note | undefined }) {
  const {
    selectedNoteId, isNewNote, noteText, setNoteText, pending, error,
    showEmptyState, goBack, handleSave, handleDeleteConfirmed,
    handleArchive, handleShare,
  } = useNoteEditor(noteId, note);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const { t } = useTranslation();

  const { loading, queryError, retryNotes } = useNoteContext();

  if (showEmptyState) {
    if (loading) return <RouteStatus kind="loading" />;
    if (queryError) return <RouteStatus kind="error" onRetry={() => { void retryNotes(); }} />;
    return <RouteStatus kind="missing" />;
  }

  return (
    <div className="note-editor">
      <h2>
        {isNewNote ? t("newNoteHeading") : selectedNoteId ? t("editNoteHeading") : ""}
      </h2>

      <ErrorMessage message={error ? t(error) : ""} />
      <textarea
        aria-label={t("noteContent")}
        placeholder={t("notePlaceholder")}
        disabled={pending}
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        className="note-input"
      />

      <NoteEditorActions
        pending={pending}
        hasSelectedNote={Boolean(selectedNoteId)}
        onSave={handleSave}
        onCancel={goBack}
        onArchive={handleArchive}
        onDelete={() => setShowDeleteAlert(true)}
        onShare={handleShare}
      />

      <ConfirmDialog
        isOpen={showDeleteAlert}
        onDidDismiss={() => setShowDeleteAlert(false)}
        header={t("delete")}
        message={t("deleteNoteConfirm")}
        cancelLabel={t("no")}
          confirmLabel={t("yes")}
          onConfirm={handleDeleteConfirmed}
      />
    </div>
  );
}
