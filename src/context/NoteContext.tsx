import React, { createContext, useContext, useEffect, useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_ALL_NOTES, CREATE_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../graphql/notes";

export interface Note {
    id: string;
    text: string;
    archived: boolean;
    createdAt: string | Date;
}

export interface NoteContextType {
    notes: Note[];
    selectedNoteId: string | null;
    selectedNoteText: string;
    isNewNote: boolean;
    setSelectedNote: (id: string, text: string, isNew?: boolean) => void;
    clearNote: () => void;
    addNote: (text: string) => void;
    updateNote: (id: string, text: string) => void;
    deleteNote: (id: string) => void;
    archiveNote: (id: string) => void;
    deletePermanently: (id:string) => void;
    shareNote: (note: Note) => void;
    shareAllNotes: () => void;
}

export const NoteContext = createContext<NoteContextType>({
    notes: [],
    selectedNoteId: null,
    selectedNoteText: "",
    isNewNote: false,
    setSelectedNote: () => { },
    clearNote: () => { },
    addNote: () => { },
    updateNote: () => { },
    deleteNote: () => { },
    archiveNote: () => { },
    deletePermanently: () => { },
    shareNote: () => { },
    shareAllNotes: () => { },
});

export const NoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
    const [selectedNoteText, setSelectedNoteText] = useState("");
    const [isNewNote, setIsNewNote] = useState(false);

    // ------------------
    // LOAD NOTES ON MOUNT
    // ------------------
    const { data, refetch } = useQuery(GET_ALL_NOTES);

    useEffect(() => {
        if (data?.notes) {
            setNotes(data.notes);
        }
    }, [data]);

    // ------------------
    // GRAPHQL MUTATIONS
    // ------------------
    const [createNoteMutation] = useMutation(CREATE_NOTE);
    const [updateNoteMutation] = useMutation(UPDATE_NOTE);
    const [deleteNoteMutation] = useMutation(DELETE_NOTE);

    const setSelectedNote = (id: string, text: string, isNew= false) => {
        setSelectedNoteId(id);
        setSelectedNoteText(text);
        setIsNewNote(isNew);
    }

    const clearNote = () => {
        setSelectedNoteId(null);
        setSelectedNoteText("");
        setIsNewNote(false);
    }

    // ------------------
    // ADD NOTE
    // ------------------
    const addNote = async (text: string) => {
        const trimmedText = text.trim();
        if (!trimmedText) return; // Prevent empty notes

        clearNote(); // Clear any previous selection

        await createNoteMutation({
            variables: { note: { text: trimmedText, archived: false } }
        });

        const { data } = await refetch();
        if (data?.notes) {
            setNotes(data.notes);
        }

        // Select the newly created note
        const latestNote = data?.notes?.at(-1);
        if (latestNote) {
            setSelectedNote(latestNote.id, trimmedText, true);
        }
    };

    // ------------------
    // UPDATE NOTE
    // ------------------
    const updateNote = async (id: string, text: string) => {
        if (!id || text.trim().length === 0) return;

        await updateNoteMutation({
            variables: { id, note: { text } }
        });

        const { data } = await refetch();
        if (data?.notes) {
            setNotes(data.notes);
        }

        if (selectedNoteId === id) {
            setSelectedNoteText(text);
        }
    }

    // ------------------
    // DELETE NOTE
    // ------------------
    const deleteNote = async (id: string) => {
        if (!id) return;

        await deleteNoteMutation({
            variables: { id }
        });

        const { data } = await refetch();
        if (data?.notes) {
            setNotes(data.notes);
        }

        if (selectedNoteId === id) {
            clearNote();
        }
    };

    // ------------------
    // ARCHIVE NOTE
    // ------------------
    const archiveNote = async (id: string) => {
        if (!id) return;

        clearNote(); // Clear any previous selection

        await updateNoteMutation({
            variables: { id, note: { archived: true } }
        });

        const { data } = await refetch();
        if (data?.notes) {
            setNotes(data.notes);
        }

        if (selectedNoteId === id) {
            clearNote();
        }
    };

    // ------------------
    // DELETE PERMANENTLY
    // ------------------
    const deletePermanently = async (id: string) => {
        if (!id) return;

        await deleteNoteMutation({
            variables: { id }
        });

        const { data } = await refetch();
        if (data?.notes) {
            setNotes(data.notes);
        }

        if (selectedNoteId === id) {
            clearNote();
        }
    };

    // ------------------
    // SHARE NOTE
    // ------------------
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

    // ------------------
    // SHARE ALL NOTES
    // ------------------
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

        const textToShare = nonArchivedNotes.map(note => note.text).join("\n");

        try {
            await navigator.share({
                title: "Duly Noted - Share All Notes",
                text: textToShare
            });
        } catch (error) {
            console.error("Error sharing all notes:", error);
        }
    };

    // ------------------
    // PROVIDER
    // ------------------
    return (
        <NoteContext.Provider value={{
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
            shareAllNotes
        }}>
            {children}
        </NoteContext.Provider>
    );
};

export const useNoteContext = () => useContext(NoteContext);