
import { useState } from "react";
import type { ReactNode } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
    GET_ALL_NOTES,
    CREATE_NOTE,
    UPDATE_NOTE,
    DELETE_NOTE,
} from "../graphql/notes";
import { NoteContext } from "./NoteContext";
import type { Note } from "../types/note";

export function NoteProvider({ children }: { children: ReactNode }) {
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
    const [selectedNoteText, setSelectedNoteText] = useState("");
    const [isNewNote, setIsNewNote] = useState(false);

    // Apollo query data is the single source of truth.
    const { data, refetch } = useQuery(GET_ALL_NOTES);
    const notes = data?.notes ?? [];

    const [createNoteMutation] = useMutation(CREATE_NOTE);
    const [updateNoteMutation] = useMutation(UPDATE_NOTE);
    const [deleteNoteMutation] = useMutation(DELETE_NOTE);

    const setSelectedNote = (
        id: string,
        text: string,
        isNew = false
    ) => {
        setSelectedNoteId(id);
        setSelectedNoteText(text);
        setIsNewNote(isNew);
    };

    const clearNote = () => {
        setSelectedNoteId(null);
        setSelectedNoteText("");
        setIsNewNote(false);
    };

    const addNote = async (text: string) => {
        const trimmedText = text.trim();
        if (!trimmedText) return;

        clearNote();

        await createNoteMutation({
            variables: {
                note: {
                    text: trimmedText,
                    archived: false,
                },
            },
        });

        await refetch();
    };

    const updateNote = async (id: string, text: string) => {
        if (!id || text.trim().length === 0) return;

        await updateNoteMutation({
            variables: { id, note: { text } },
        });

        await refetch();

        setSelectedNoteText(previousText =>
            selectedNoteId === id ? text : previousText
        );
    };

    const deleteNote = async (id: string) => {
        if (!id) return;

        await deleteNoteMutation({
            variables: { id },
        });

        await refetch();

        if (selectedNoteId === id) {
            clearNote();
        }
    };

    const archiveNote = async (id: string) => {
        if (!id) return;

        clearNote();

        await updateNoteMutation({
            variables: {
                id,
                note: { archived: true },
            },
        });

        await refetch();
    };

    const deletePermanently = deleteNote;

    const shareNote = async (note: Note) => {
        if (!navigator.share) {
            console.warn("Web Share API not supported in this browser.");
            return;
        }

        try {
            await navigator.share({
                title: "Duly Noted - Share Note",
                text: note.text,
            });
        } catch (error) {
            console.error("Error sharing note:", error);
        }
    };

    const shareAllNotes = async () => {
        if (!navigator.share) {
            console.warn("Web Share API not supported in this browser.");
            return;
        }

        const nonArchivedNotes = notes.filter(note => !note.archived);

        if (nonArchivedNotes.length === 0) {
            console.warn("No notes available to share.");
            return;
        }

        const textToShare = nonArchivedNotes
            .map(note => note.text)
            .join("\n");

        try {
            await navigator.share({
                title: "Duly Noted - Share All Notes",
                text: textToShare,
            });
        } catch (error) {
            console.error("Error sharing all notes:", error);
        }
    };

    return (
        <NoteContext.Provider
            value={{
                notes,
                selectedNoteId,
                selectedNoteText,
                isNewNote,
                setSelectedNote,
                clearNote,
                addNote,
                updateNote,
                deleteNote,
                archiveNote,
                deletePermanently,
                shareNote,
                shareAllNotes,
            }}
        >
            {children}
        </NoteContext.Provider>
    );
}
