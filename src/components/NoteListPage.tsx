import { routes } from '../routing/routes';
import React, { useRef, useState } from 'react';
import ErrorMessage from './ErrorMessage';
import { ShareUnsupportedError } from '../utils/shareContent';
import { IonFab, IonFabButton, IonIcon } from '@ionic/react';
import PageLayout from './PageLayout';
import EmptyState from './EmptyState';
import NoteQueryStatus from './NoteQueryStatus';
import NoteCard from './NoteCard';
import NoteListItem from './NoteListItem';
import { useNoteContext } from '../context/useNoteContext';
import { useNavigate } from 'react-router-dom';
import { add, shareOutline } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';

import type { Note } from "../types/note";

interface NoteListPageProps {
  notes: Note[];
}

const NoteListPage: React.FC<NoteListPageProps> = ({ notes }) => {
  const { shareAllNotes, hasLoaded, loading, queryError } = useNoteContext();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const busy = useRef(false);
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState<"shareAllNotesError" | "shareUnsupported" | "">("");

  const handleShareAll = async () => {
    if (busy.current || !hasLoaded || notes.length === 0) return;
    busy.current = true;
    setSharing(true);
    setShareError("");
    try {
      await shareAllNotes();
    } catch (error) {
      setShareError(error instanceof ShareUnsupportedError ? 'shareUnsupported' : 'shareAllNotesError');
    } finally {
      busy.current = false;
      setSharing(false);
    }
  };

  const handleAddNote = () => {
    navigate(routes.newNote);
  };

  const handleSelectNote = (noteId: string) => {
    navigate(routes.editNote(noteId));
  };

  return (
    <PageLayout title={t("noteListTitle")} condensed>
      <div className="noteListPage">
        <NoteQueryStatus />
        <ErrorMessage message={shareError ? t(shareError) : ""} />
        {notes.length === 0 ? (
          hasLoaded && !loading && !queryError && <EmptyState message={t("noNotesYet")} />
        ) : (
          <div className="note-grid">{notes.map(note => (
            <NoteCard
              key={note.id}
            >
              <NoteListItem
                id={note.id}
                text={note.text}
                updatedAt={note.updatedAt}
                onSelect={handleSelectNote}
              />
            </NoteCard>
          ))}</div>
        )}
      </div>
      <IonFab horizontal='end' vertical='bottom' slot='fixed' className="note-fab">
        <IonFabButton onClick={handleAddNote} aria-label={t("newNoteHeading")}>
          <IonIcon icon={add} />
        </IonFabButton>
      </IonFab>

      <IonFab horizontal="start" vertical="bottom" slot="fixed" className="note-fab">
        <IonFabButton onClick={handleShareAll} aria-label={t("shareAllLabel")} disabled={sharing || !hasLoaded || notes.length === 0}>
          <IonIcon icon={shareOutline} />
        </IonFabButton>
      </IonFab>
    </PageLayout>
  );
};

export default NoteListPage;
