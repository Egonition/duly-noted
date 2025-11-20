import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab2.css';
import NoteEditPage from '../components/NoteEditPage';
import { useTranslation } from 'react-i18next';

const Tab2: React.FC = () => {
  const { t } = useTranslation();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t("addNewNote")}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t("addNewNote")}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <NoteEditPage />
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
