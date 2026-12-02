import { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonAlert, IonButton } from '@ionic/react';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Tab3() {
  const { archivedNotes, deletePermanently, selectNote } = useNoteContext();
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
    selectNote(noteId);
    navigate('/tab2');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t("archivedNotesTitle")}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {error && <p role="alert">{error}</p>}
        <div className="noteListPage" style={{ padding: '16px' }}>
          {archivedNotes.length === 0 ? (
            <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
              {t("noNotesYet")}
            </p>
          ) : (
            archivedNotes.map(note => (
              <div
                key={note.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: '#fff',
                  borderRadius: '10px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  padding: '12px 16px',
                  marginBottom: '12px',
                  cursor: 'pointer',
                  transition: 'transform 0.1s',
                  color: '#222'
                }}
              >
                <div onClick={() => handleSelectNote(note.id)}>
                  <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
                    {note.text}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                    {new Date(note.updatedAt).toLocaleString()}
                  </div>
                </div>
                <IonButton
                  disabled={pending}
                  color="danger"
                  size="small"
                  expand="block"
                  onClick={() => { setNoteToDelete(note.id); setShowDeleteAlert(true); }}
                >
                  {t("deletePermanently")}
                </IonButton>
              </div>
            ))
          )}
        </div>

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header={t("deletePermanently")}
          message={t("deletePermanentlyConfirm")}
          buttons={[
            { text: t("cancel"), role: 'cancel' },
            { text: t("deletePermanently"), handler: handleDeleteConfirmed }
          ]}
        />
      </IonContent>
    </IonPage>
  );
}
