import type { ReactNode } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

interface PageLayoutProps {
  title: string;
  condensed?: boolean;
  children: ReactNode;
}

export default function PageLayout({ title, condensed = false, children }: PageLayoutProps) {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>{title}</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {condensed && (
          <IonHeader collapse="condense">
            <IonToolbar><IonTitle size="large">{title}</IonTitle></IonToolbar>
          </IonHeader>
        )}
        {children}
      </IonContent>
    </IonPage>
  );
}
