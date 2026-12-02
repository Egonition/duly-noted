import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/useNoteContext';

export function useNoteEditor(initialText: string) {
  const { selection, selectedNote, notes, updateNote, deleteNote, addNote,
    clearNote, archiveNote, shareNote } = useNoteContext();
  const selectedNoteId = selection.mode === "edit" ? selection.noteId : null;
  const isNewNote = selection.mode === "create";
  const [draft, setDraft] = useState<string | undefined>(undefined);
  const noteText = draft ?? selectedNote?.text ?? initialText;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const navigate = useNavigate();

  const goBack = () => {
    clearNote();
    navigate('/tab1');
  };

  const runOperation = async (operation: () => Promise<void>, destination: string) => {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      await operation();
      if (mounted.current) { clearNote(); navigate(destination); }
    } catch {
      if (mounted.current) setError("Unable to complete note operation. Please try again.");
    } finally {
      busy.current = false;
      if (mounted.current) setPending(false);
    }
  };
  const handleSave = () => runOperation(async () => {
    const text = noteText.trim();
    if (selectedNoteId && !text) await deleteNote(selectedNoteId);
    else if (selectedNoteId) await updateNote(selectedNoteId, text);
    else await addNote(text);
  }, '/tab1');
  const handleDeleteConfirmed = () => runOperation(async () => {
    if (selectedNoteId) await deleteNote(selectedNoteId);
  }, '/tab1');
  const handleArchive = () => runOperation(async () => {
    if (selectedNoteId) await archiveNote(selectedNoteId);
  }, '/tab3');

  const handleShare = () => {
    if (selectedNote) void shareNote(selectedNote);
  };

  return {
    selectedNoteId, isNewNote, noteText, setNoteText: setDraft,
    pending, error, hasNotes: notes.length > 0,
    showEmptyState: (!selectedNoteId && !isNewNote) || Boolean(selectedNoteId && !selectedNote && !pending),
    goBack, handleSave, handleDeleteConfirmed, handleArchive, handleShare,
  };
}
