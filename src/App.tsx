import React from 'react';
import { Navigate, Route, useParams } from 'react-router-dom';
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
import { createOutline, archiveOutline, documentTextOutline } from 'ionicons/icons';
import NotesPage from './pages/NotesPage';
import EditorPage from './pages/EditorPage';
import ArchivedPage from './pages/ArchivedPage';
import NotFoundPage from './pages/NotFoundPage';
import { routes } from './routing/routes';
import {
    ApolloClient,
    HttpLink,
} from "@apollo/client";
import { createNoteCache } from "./graphql/cache";
import { ApolloProvider } from "@apollo/client/react";
import { NoteProvider } from './context/NoteProvider';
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
        uri: import.meta.env.VITE_GRAPHQL_URL?.trim() || "http://localhost:3030"
    }),
    cache: createNoteCache()
});

function LegacyEditorRedirect() {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={id ? routes.editNote(id) : routes.newNote} replace />;
}

const AppTabs: React.FC = () => {
  const { t } = useTranslation();

  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path={routes.notes} element={<NotesPage />} />
        <Route path={routes.newNote} element={<EditorPage />} />
        <Route path={routes.editNotePattern} element={<EditorPage />} />
        <Route path={routes.archived} element={<ArchivedPage />} />
        <Route path="/tab1" element={<Navigate to={routes.notes} replace />} />
        <Route path="/tab2" element={<Navigate to={routes.newNote} replace />} />
        <Route path="/tab2/:id" element={<LegacyEditorRedirect />} />
        <Route path="/tab3" element={<Navigate to={routes.archived} replace />} />
        <Route path="/editor" element={<Navigate to={routes.newNote} replace />} />
        <Route path="/" element={<Navigate to={routes.notes} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="notes" href={routes.notes}>
          <IonIcon aria-hidden="true" icon={documentTextOutline} />
          <IonLabel>{t("noteListTitle")}</IonLabel>
        </IonTabButton>
        <IonTabButton tab="editor" href={routes.newNote}>
          <IonIcon aria-hidden="true" icon={createOutline} />
          <IonLabel>{t("addNewNote")}</IonLabel>
        </IonTabButton>
        <IonTabButton tab="archived" href={routes.archived}>
          <IonIcon aria-hidden="true" icon={archiveOutline} />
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
