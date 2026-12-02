import React from 'react';
import { IonFab, IonFabButton, IonIcon } from '@ionic/react';
import PageLayout from './PageLayout';
import EmptyState from './EmptyState';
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
  const { selectNote, startNewNote, shareAllNotes } = useNoteContext();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleAddNote = () => {
    startNewNote();
    navigate('/tab2');
  };

  const handleSelectNote = (noteId: string) => {
    selectNote(noteId);
    navigate(`/tab2/${noteId}`);
  };

  return (
    <PageLayout title={t("noteListTitle")} condensed>
      <div className="noteListPage" style={{ padding: '16px' }}>
        {notes.length === 0 ? (
          <EmptyState message={t("noNotesYet")} />
        ) : (
          notes.map(note => (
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
    </PageLayout>
  );
};

export default NoteListPage;
