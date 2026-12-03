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
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      padding: '16px',
      maxWidth: '600px',
      margin: '16px auto',
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ marginBottom: '12px', color: '#222' }}>
        {isNewNote ? t("addNewNote") : selectedNoteId ? t("editingNote", { id: selectedNoteId }) : ""}
      </h2>

      <ErrorMessage message={error ? t(error) : ""} />
      <textarea
        disabled={pending}
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        style={{
          width: '100%',
          minHeight: '150px',
          padding: '12px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          marginBottom: '16px',
          resize: 'vertical'
        }}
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
