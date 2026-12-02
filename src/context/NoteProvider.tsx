import { useState } from "react";
import type { ReactNode } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_ALL_NOTES, CREATE_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../graphql/notes";
import { NoteContext } from "./NoteContext";
import type { NoteSelection } from "./types";
import type { Note } from "../types/note";

export function NoteProvider({ children }: { children: ReactNode }) {
    const [selection, setSelection] = useState<NoteSelection>({ mode: "none" });
    const { data } = useQuery(GET_ALL_NOTES);
    const notes = data?.notes ?? [];
    const activeNotes = notes.filter(note => !note.archived);
    const archivedNotes = notes.filter(note => note.archived);
    const selectedNote = selection.mode === "edit"
        ? notes.find(note => note.id === selection.noteId) : undefined;

    const [createNoteMutation] = useMutation(CREATE_NOTE, {
        update(cache, { data }) {
            const note = data?.createNote;
            if (!note) return;
            cache.updateQuery({ query: GET_ALL_NOTES }, current => current
                ? { notes: [...current.notes.filter(item => item.id !== note.id), note] }
                : undefined);
        },
    });
    // Apollo normalizes updated notes by __typename and id.
    const [updateNoteMutation] = useMutation(UPDATE_NOTE);
    const [deleteNoteMutation] = useMutation(DELETE_NOTE, {
        update(cache, { data }) {
            const id = data?.deleteNote.id;
            if (!id) return;
            cache.updateQuery({ query: GET_ALL_NOTES }, current => current
                ? { notes: current.notes.filter(note => note.id !== id) }
                : undefined);
        },
    });

    const selectNote = (id: string) => setSelection({ mode: "edit", noteId: id });
    const startNewNote = () => setSelection({ mode: "create" });
    const clearNote = () => setSelection({ mode: "none" });

    const addNote = async (text: string) => {
        const trimmedText = text.trim();
        if (!trimmedText) return;
        await createNoteMutation({ variables: { note: { text: trimmedText, archived: false } } });
    };
    const updateNote = async (id: string, text: string) => {
        if (!id || !text.trim()) return;
        await updateNoteMutation({ variables: { id, note: { text } } });
    };
    const deleteNote = async (id: string) => {
        if (!id) return;
        await deleteNoteMutation({ variables: { id } });
    };
    const archiveNote = async (id: string) => {
        if (!id) return;
        await updateNoteMutation({ variables: { id, note: { archived: true } } });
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

        const nonArchivedNotes = activeNotes;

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
        <NoteContext.Provider value={{ notes, activeNotes, archivedNotes, selection,
            selectedNote, selectNote, startNewNote, clearNote, addNote, updateNote,
            deleteNote, archiveNote, deletePermanently, shareNote, shareAllNotes }}>
            {children}
        </NoteContext.Provider>
    );
}
