import type { Note } from '../types/note';
import { routes } from '../routing/routes';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIonViewWillEnter, useIonViewWillLeave } from '@ionic/react';
import { useNoteContext } from '../context/useNoteContext';

export function useNoteEditor(
    noteId: string | undefined,
    selectedNote: Note | undefined
) {
    const {
        notes,
        updateNote,
        deleteNote,
        addNote,
        archiveNote,
        shareNote
    } = useNoteContext();

    const selectedNoteId = noteId ?? null;
    const isNewNote = noteId === undefined;

    const returnDestination = selectedNote?.archived
        ? routes.archived
        : routes.notes;

    const [draft, setDraft] = useState<string | undefined>(undefined);
    const noteText = draft ?? selectedNote?.text ?? "";

    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    const busy = useRef(false);
    const mounted = useRef(true);
    const active = useRef(true);
    const navigationVersion = useRef(0);

    const navigate = useNavigate();

    useEffect(() => {
        mounted.current = true;

        return () => {
            mounted.current = false;
            navigationVersion.current += 1;
        };
    }, []);

    useIonViewWillEnter(() => {
        active.current = true;
    });

    useIonViewWillLeave(() => {
        active.current = false;
        navigationVersion.current += 1;
    });

    const goBack = () => {
        setDraft(undefined);
        setError("");
        navigate(returnDestination);
    };

    const runOperation = async (
        operation: () => Promise<void>,
        destination: string
    ) => {
        if (busy.current || !active.current) return;

        const operationVersion = navigationVersion.current;

        const isCurrentSession = () =>
            mounted.current &&
            active.current &&
            navigationVersion.current === operationVersion;

        busy.current = true;
        setPending(true);
        setError("");

        try {
            await operation();

            if (isCurrentSession()) {
                setDraft(undefined);
                navigate(destination);
            }
        } catch {
            if (isCurrentSession()) {
                setError(
                    "Unable to complete note operation. Please try again."
                );
            }
        } finally {
            busy.current = false;

            if (mounted.current) {
                setPending(false);
            }
        }
    };

    const handleSave = () => runOperation(async () => {
        const text = noteText.trim();

        if (selectedNoteId && !text) {
            await deleteNote(selectedNoteId);
        } else if (selectedNoteId) {
            await updateNote(selectedNoteId, text);
        } else {
            await addNote(text);
        }
    }, returnDestination);

    const handleDeleteConfirmed = () => runOperation(async () => {
        if (selectedNoteId) {
            await deleteNote(selectedNoteId);
        }
    }, returnDestination);

    const handleArchive = () => runOperation(async () => {
        if (selectedNoteId) {
            await archiveNote(selectedNoteId);
        }
    }, routes.archived);

    const handleShare = () => {
        if (selectedNote) {
            void shareNote(selectedNote);
        }
    };

    return {
        selectedNoteId,
        isNewNote,
        noteText,
        setNoteText: setDraft,
        pending,
        error,
        hasNotes: notes.length > 0,
        showEmptyState:
            (!selectedNoteId && !isNewNote) ||
            Boolean(selectedNoteId && !selectedNote && !pending),
        goBack,
        handleSave,
        handleDeleteConfirmed,
        handleArchive,
        handleShare,
    };
}