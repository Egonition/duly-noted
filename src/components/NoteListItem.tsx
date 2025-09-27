import React from 'react';
import PropTypes from 'prop-types';

export default function NoteListItem({id, text, dateTimeText, onClick}){
    // Truncate Text at 200 Characters
    const truncatedText =
        text.length > 200 ? text.substring(0, 200).trimEnd() + "..." : text;
    
    // Click Handler
    const handleClick = () => {
        if (onClick) {
            onClick(id);
        }
    };

    return (
        <div 
            className="page"
            style={{ cursor: "pointer"}}
            onClick={handleClick}
        >
            <div className="noteList">
                <div className="noteListItem">
                    <p>{truncatedText}</p>
                    <p>{dateTimeText}</p>
                </div>
            </div>
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    dateTimeText: PropTypes.string.isRequired,
    onClick: PropTypes.func,
}