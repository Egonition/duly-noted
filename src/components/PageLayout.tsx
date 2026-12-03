import "../theme/variables.css";
import type { ReactNode } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

interface PageLayoutProps {
  title: string;
  condensed?: boolean;
  children: ReactNode;
}

export default function PageLayout({
  title,
  children
}: PageLayoutProps) {
  return (
    <IonPage>
      <IonHeader className="app-header">
        <IonToolbar>
          <IonTitle>
            <span className="app-brand">Duly Noted</span>
            <span className="page-title">{title}</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="app-content">
        {children}
      </IonContent>
    </IonPage>
  );
}