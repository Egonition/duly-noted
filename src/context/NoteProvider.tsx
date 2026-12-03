import type { ReactNode } from "react";
import { useRef } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_ALL_NOTES, CREATE_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../graphql/notes";
import { NoteContext } from "./NoteContext";
import { shareContent } from "../utils/shareContent";
import type { Note } from "../types/note";

export function NoteProvider({ children }: { children: ReactNode }) {
    const { data, previousData, loading, error, refetch } = useQuery(GET_ALL_NOTES, {
        notifyOnNetworkStatusChange: true,
    });
    const availableData = data ?? previousData;
    const hasLoaded = availableData !== undefined;
    const refreshing = loading && hasLoaded;
    const notes = availableData?.notes ?? [];
    const retryPending = useRef(false);
    const sharePending = useRef(false);

    const retryNotes = async () => {
        if (loading || retryPending.current) return;
        retryPending.current = true;
        try {
            await refetch();
        } catch {
            // The query exposes the failure through its error state.
        } finally {
            retryPending.current = false;
        }
    };
    const activeNotes = notes.filter(note => !note.archived);
    const archivedNotes = notes.filter(note => note.archived);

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

    const shareNote = (note: Note) => shareContent({
        title: "Duly Noted - Share Note",
        text: note.text,
    }, sharePending);

    const shareAllNotes = async () => {
        if (activeNotes.length === 0) return;
        await shareContent({
            title: "Duly Noted - Share All Notes",
            text: activeNotes.map(note => note.text).join("\n"),
        }, sharePending);
    };

    return (
        <NoteContext.Provider value={{ loading, queryError: !loading && Boolean(error), hasLoaded, refreshing, retryNotes, notes, activeNotes, archivedNotes,
            addNote, updateNote,
            deleteNote, archiveNote, deletePermanently, shareNote, shareAllNotes }}>
            {children}
        </NoteContext.Provider>
    );
}
