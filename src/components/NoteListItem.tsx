import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import dayjs from 'dayjs';
import relativeTime from "dayjs/plugin/relativeTime";
import ReactMarkdown from 'react-markdown';

dayjs.extend(relativeTime);

function formatDate(date: Date | string): string {
    const now = dayjs();
    const oneWeekAgo = now.subtract(7, 'day');

    if (dayjs(date).isAfter(oneWeekAgo)) {
        return dayjs(date).fromNow();
    } else {
        return dayjs(date).format("h:m a on M/D/YYYY");
    }
}

export default function NoteListItem(props: { id: string, text: string, createdAt: Date | string, onClick?: () => void}){
    const { id, text, createdAt } = props;
    const navigate = useNavigate();
    const { setSelectedNote } = useNoteContext();

    // Show "No note text" if empty or whitespace
    const displayText = text.trim() === "" ? "No note text" : text;

    // Truncate Text at 200 Characters
    const truncatedText =
        displayText.length > 200 ? text.substring(0, 200).trimEnd() + "..." : displayText;
    
    // Click Handler
    const handleClick = (event: React.MouseEvent) => {
        event.preventDefault();
        setSelectedNote(id, text);
        navigate(`/tab2/${id}`);
    };

    return (
    <div className="noteListItem" onClick={handleClick}>
        <ReactMarkdown>{truncatedText}</ReactMarkdown>
        <p>Last updated: {formatDate(createdAt)}</p>
    </div>
    );

}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]).isRequired,
    onClick: PropTypes.func,
}