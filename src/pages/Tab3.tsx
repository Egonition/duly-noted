import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonAlert, IonButton } from '@ionic/react';
import { useNoteContext } from '../context/NoteContext';
import { useHistory } from 'react-router';
import { useTranslation } from 'react-i18next';

export default function Tab3() {
  const { notes, deletePermanently, setSelectedNote } = useNoteContext();
  const history = useHistory();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const { t } = useTranslation();

  const archivedNotes = notes.filter(note => note.archived);

  const handleDeleteConfirmed = () => {
    if (noteToDelete) {
      deletePermanently(noteToDelete);
    }
    setNoteToDelete(null);
    setShowDeleteAlert(false);
  };

  const handleSelectNote = (noteId: string, noteText: string) => {
    setSelectedNote(noteId, noteText, false);
    history.push('/tab2');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t("archivedNotesTitle")}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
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
                <div onClick={() => handleSelectNote(note.id, note.text)}>
                  <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
                    {note.text}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                    {new Date(note.createdAt).toLocaleString()}
                  </div>
                </div>
                <IonButton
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
