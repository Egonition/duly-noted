import { useContext } from "react";
import { NoteContext } from "./NoteContext";

export const useNoteContext = () => useContext(NoteContext);