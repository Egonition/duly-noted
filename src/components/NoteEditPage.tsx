import { useState, useRef, useEffect } from 'react';
import { IonAlert } from '@ionic/react';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NoteEditPage() {
  const { selection, selectedNote } = useNoteContext();
  const key = selection.mode === "edit" ? `edit:${selection.noteId}` : selection.mode;
  return <NoteEditor key={key} initialText={selectedNote?.text ?? ""} />;
}

function NoteEditor({ initialText }: { initialText: string }) {
  const { selection, selectedNote, notes, updateNote, deleteNote, addNote,
    clearNote, archiveNote, shareNote } = useNoteContext();
  const selectedNoteId = selection.mode === "edit" ? selection.noteId : null;
  const isNewNote = selection.mode === "create";
  const [draft, setDraft] = useState<string | undefined>(undefined);
  const noteText = draft ?? selectedNote?.text ?? initialText;
  const setNoteText = setDraft;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  if ((!selectedNoteId && !isNewNote) || (selectedNoteId && !selectedNote && !pending)) {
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

  const runOperation = async (operation: () => Promise<void>, destination: string) => {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      await operation();
      if (mounted.current) { clearNote(); navigate(destination); }
    } catch {
      if (mounted.current) setError("Unable to complete note operation. Please try again.");
    } finally {
      busy.current = false;
      if (mounted.current) setPending(false);
    }
  };
  const handleSave = () => runOperation(async () => {
    const text = noteText.trim();
    if (selectedNoteId && !text) await deleteNote(selectedNoteId);
    else if (selectedNoteId) await updateNote(selectedNoteId, text);
    else await addNote(text);
  }, '/tab1');
  const handleDeleteConfirmed = () => runOperation(async () => {
    if (selectedNoteId) await deleteNote(selectedNoteId);
  }, '/tab1');
  const handleArchive = () => runOperation(async () => {
    if (selectedNoteId) await archiveNote(selectedNoteId);
  }, '/tab3');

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

      {error && (
        <p
          role="alert"
          style={{
            color: '#991b1b',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '16px',
            fontSize: '14px'
          }}
        >
          {error}
        </p>
      )}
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

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          disabled={pending}
          onClick={handleSave}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#3880ff', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {t("save")}
        </button>
        <button
          disabled={pending}
          onClick={goBack}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#ccc', color: '#222', border: 'none', cursor: 'pointer' }}
        >
          {t("cancel")}
        </button>

        {selectedNoteId && !isNewNote && (
          <>
            <button
          disabled={pending}
              onClick={handleArchive}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#10dc60', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("archive")}
            </button>
            <button
          disabled={pending}
              onClick={() => setShowDeleteAlert(true)}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#eb445a', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("delete")}
            </button>
          </>
        )}

        {selectedNoteId && (
          <button
          disabled={pending}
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
