import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab1.css';
import NoteListPage from '../components/NoteListPage';
import { useNoteContext } from '../context/NoteContext';
import { useTranslation } from 'react-i18next';

const Tab1: React.FC = () => {
  const { notes } = useNoteContext();
  const { t } = useTranslation();

  // Filter out archived notes
  const activeNotes = notes.filter(note => !note.archived)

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

        <NoteListPage notes={activeNotes} />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
