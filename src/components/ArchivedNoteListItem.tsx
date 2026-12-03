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
        <div className="archived-text">
          {note.text}
        </div>
        <div className="note-date">
          {formatArchivedDate(note.updatedAt)}
        </div>
      </NoteSelectionArea>
      <IonButton
        disabled={pending}
        className="permanent-delete"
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
