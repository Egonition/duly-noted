import NoteSelectionArea from "./NoteSelectionArea";
import NoteCard from "./NoteCard";
import { IonButton } from "@ionic/react";
import { useTranslation } from "react-i18next";
import type { Note } from "../types/note";
import { formatArchivedDate } from "../utils/formatDate";

interface ArchivedNoteListItemProps {
  note: Note;
  pending: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ArchivedNoteListItem({ note, pending, onSelect, onDelete }: ArchivedNoteListItemProps) {
  const { t } = useTranslation();
  return (
    <NoteCard stacked>
      <NoteSelectionArea onSelect={() => onSelect(note.id)}>
        <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
          {note.text}
        </div>
        <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
          {formatArchivedDate(note.updatedAt)}
        </div>
      </NoteSelectionArea>
      <IonButton
        disabled={pending}
        color="danger"
        size="small"
        expand="block"
        onClick={() => onDelete(note.id)}
      >
        {t("deletePermanently")}
      </IonButton>
    </NoteCard>
  );
}
