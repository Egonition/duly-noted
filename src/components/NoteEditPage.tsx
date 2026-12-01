import { useState } from 'react';
import { IonAlert } from '@ionic/react';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NoteEditPage() {
  const { selectedNoteId, selectedNoteText, isNewNote } = useNoteContext();

  return (
    <NoteEditor
      key={JSON.stringify([selectedNoteId, selectedNoteText, isNewNote])}
    />
  );
}

function NoteEditor() {
  const {
    selectedNoteId,
    selectedNoteText,
    isNewNote,
    notes,
    updateNote,
    deleteNote,
    addNote,
    clearNote,
    archiveNote,
    shareNote
  } = useNoteContext();

  const [noteText, setNoteText] = useState(
      isNewNote ? "" : selectedNoteText || ""
  );
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (!selectedNoteId && !isNewNote) {
    return (
      <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>
        {notes.length === 0 ? t("noNotesYet") : t("selectNoteToEdit")}
      </div>
    );
  }

  const goBack = () => {
    clearNote();
    navigate('/tab1');
  };

  const handleSave = () => {
    const trimmedText = noteText.trim();
    if (trimmedText.length === 0 && selectedNoteId) deleteNote(selectedNoteId);
    else if (selectedNoteId) updateNote(selectedNoteId, trimmedText);
    else addNote(trimmedText);
    goBack();
  };

  const handleDeleteConfirmed = () => {
    if (selectedNoteId) deleteNote(selectedNoteId);
    goBack();
  };

  const handleArchive = () => {
    if (selectedNoteId) archiveNote(selectedNoteId);
    clearNote();
    navigate('/tab3');
  };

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

      <textarea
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

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          onClick={handleSave}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#3880ff', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {t("save")}
        </button>
        <button
          onClick={goBack}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#ccc', color: '#222', border: 'none', cursor: 'pointer' }}
        >
          {t("cancel")}
        </button>

        {selectedNoteId && !isNewNote && (
          <>
            <button
              onClick={handleArchive}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#10dc60', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("archive")}
            </button>
            <button
              onClick={() => setShowDeleteAlert(true)}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#eb445a', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("delete")}
            </button>
          </>
        )}

        {selectedNoteId && (
          <button
            onClick={() => {
              const note = notes.find(n => n.id === selectedNoteId);
              if (note) shareNote(note);
            }}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              background: '#5260ff',
              color: '#fff',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {t("Share")}
          </button>
        )}
      </div>

      <IonAlert
        isOpen={showDeleteAlert}
        onDidDismiss={() => setShowDeleteAlert(false)}
        header={t("delete")}
        message={t("deleteNoteConfirm")}
        buttons={[
          { text: t("no"), role: 'cancel' },
          { text: t("yes"), handler: handleDeleteConfirmed }
        ]}
      />
    </div>
  );
}
