import React from 'react';
import { Navigate, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { ellipse, square, triangle } from 'ionicons/icons';
import Tab1 from './pages/Tab1';
import Tab2 from './pages/Tab2';
import Tab3 from './pages/Tab3';
import {
    ApolloClient,
    HttpLink,
} from "@apollo/client";
import { createNoteCache } from "./graphql/cache";
import { ApolloProvider } from "@apollo/client/react";
import { NoteProvider } from './context/NoteProvider';
import { useNoteContext } from './context/useNoteContext';
import { useTranslation } from 'react-i18next';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const client = new ApolloClient({
    link: new HttpLink({
        uri: "http://localhost:3030"
    }),
    cache: createNoteCache()
});

const AppTabs: React.FC = () => {
  const { clearNote } = useNoteContext();
  const { t } = useTranslation();

  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/tab1" element={<Tab1 />} />
        <Route path="/tab2/:id" element={<Tab2 />} />
        <Route path="/tab2" element={<Tab2 />} />
        <Route path="/tab3" element={<Tab3 />} />
        <Route path="/" element={<Navigate to="/tab1" replace />} />
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="tab1" href="/tab1" onClick={clearNote}>
          <IonIcon aria-hidden="true" icon={triangle} />
          <IonLabel>{t("noteListTitle")}</IonLabel>
        </IonTabButton>
        <IonTabButton tab="tab2" href="/tab2">
          <IonIcon aria-hidden="true" icon={ellipse} />
          <IonLabel>{t("addNewNote")}</IonLabel>
        </IonTabButton>
        <IonTabButton tab="tab3" href="/tab3" onClick={clearNote}>
          <IonIcon aria-hidden="true" icon={square} />
          <IonLabel>{t("archivedNotesTitle")}</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  )
}

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
     <IonApp>
        <IonReactRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <NoteProvider>
            <AppTabs />
          </NoteProvider>
        </IonReactRouter>
      </IonApp>
    </ApolloProvider>
  );
};

export default App;
