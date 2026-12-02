import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/useNoteContext';
import dayjs from 'dayjs';
import relativeTime from "dayjs/plugin/relativeTime";
import ReactMarkdown from 'react-markdown';

import type { Note } from "../types/note";

type NoteListItemProps = Pick<Note, "id" | "text" | "updatedAt">;

dayjs.extend(relativeTime);

function formatDate(date: string): string {
    const now = dayjs();
    const oneWeekAgo = now.subtract(7, 'day');

    if (dayjs(date).isAfter(oneWeekAgo)) {
        return dayjs(date).fromNow();
    } else {
        return dayjs(date).format("h:m a on M/D/YYYY");
    }
}

export default function NoteListItem(props: NoteListItemProps){
    const { id, text, updatedAt } = props;
    const navigate = useNavigate();
    const { selectNote } = useNoteContext();

    // Show "No note text" if empty or whitespace
    const displayText = text.trim() === "" ? "No note text" : text;

    // Truncate Text at 200 Characters
    const truncatedText =
        displayText.length > 200 ? text.substring(0, 200).trimEnd() + "..." : displayText;
    
    // Click Handler
    const handleClick = (event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        selectNote(id);
        navigate(`/tab2/${id}`);
    };

    return (
    <div className="noteListItem" onClick={handleClick}>
        <ReactMarkdown>{truncatedText}</ReactMarkdown>
        <p>Last updated: {formatDate(updatedAt)}</p>
    </div>
    );

}
