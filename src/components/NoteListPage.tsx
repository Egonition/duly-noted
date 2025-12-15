import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonFab, IonFabButton, IonIcon } from '@ionic/react';
import NoteListItem from './NoteListItem'; // make sure path is correct
import { useNoteContext } from '../context/NoteContext';
import { useHistory } from 'react-router';
import { add, shareOutline } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';

interface NoteListPageProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  notes: any[];
}

const NoteListPage: React.FC<NoteListPageProps> = ({ notes }) => {
  const { setSelectedNote, shareAllNotes } = useNoteContext();
  const { t } = useTranslation();
  const history = useHistory();

  const handleAddNote = () => {
    setSelectedNote("", "", true);
    history.push('/tab2');
  };

  const handleSelectNote = (noteId: string, noteText: string) => {
    setSelectedNote(noteId, noteText, false);
    history.push('/tab2');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t("noteListTitle")}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t("noteListTitle")}</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="noteListPage" style={{ padding: '16px' }}>
          {notes.length === 0 ? (
            <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
              {t("noNotesYet")}
            </p>
          ) : (
            notes.map(note => (
              <div
                key={note.id}
                style={{
                  background: '#fff',
                  borderRadius: '10px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  padding: '12px 16px',
                  marginBottom: '12px',
                  cursor: 'pointer',
                  transition: 'transform 0.1s',
                  color: '#222'
                }}
                onClick={() => handleSelectNote(note.id, note.text)}
              >
                <NoteListItem
                  id={note.id}
                  text={note.text}
                  createdAt={note.createdAt}
                />
              </div>
            ))
          )}
        </div>
        <IonFab horizontal='end' vertical='bottom' slot='fixed' style={{ bottom: '72px' }}>
          <IonFabButton onClick={handleAddNote}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonFab horizontal="start" vertical="bottom" slot="fixed" style={{ bottom: '72px' }}>
          <IonFabButton onClick={shareAllNotes}>
            <IonIcon icon={shareOutline} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default NoteListPage;
