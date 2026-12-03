import type { Note } from '../types/note';
import { routes } from '../routing/routes';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIonViewWillEnter, useIonViewWillLeave } from '@ionic/react';
import { useNoteContext } from '../context/useNoteContext';

import { ShareUnsupportedError } from '../utils/shareContent';

type MutationError = 'createNoteError' | 'updateNoteError' | 'archiveNoteError' | 'deleteNoteError';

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
    const [error, setError] = useState<MutationError | "shareNoteError" | "shareUnsupported" | "">("");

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
        destination: string,
        errorKey: MutationError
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
                setError(errorKey);
            }
        } finally {
            busy.current = false;

            if (mounted.current) {
                setPending(false);
            }
        }
    };

    const handleSave = () => {
        const text = noteText.trim();
        if (selectedNoteId && !text) {
            return runOperation(() => deleteNote(selectedNoteId), returnDestination, 'deleteNoteError');
        }
        if (selectedNoteId) {
            return runOperation(() => updateNote(selectedNoteId, text), returnDestination, 'updateNoteError');
        }
        return runOperation(() => addNote(text), returnDestination, 'createNoteError');
    };

    const handleDeleteConfirmed = async () => {
        if (selectedNoteId) {
            await runOperation(() => deleteNote(selectedNoteId), returnDestination, 'deleteNoteError');
        }
    };

    const handleArchive = async () => {
        if (selectedNoteId) {
            await runOperation(() => archiveNote(selectedNoteId), routes.archived, 'archiveNoteError');
        }
    };

    const handleShare = async () => {
        if (!selectedNote || busy.current || !active.current) return;
        const version = navigationVersion.current;
        busy.current = true;
        setPending(true);
        setError("");
        try {
            await shareNote(selectedNote);
        } catch (error) {
            if (mounted.current && active.current && navigationVersion.current === version) {
                setError(error instanceof ShareUnsupportedError ? 'shareUnsupported' : 'shareNoteError');
            }
        } finally {
            busy.current = false;
            if (mounted.current) setPending(false);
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
