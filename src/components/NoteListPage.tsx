import React from 'react';
import PropTypes from 'prop-types';
import NoteListItem from './NoteListItem';

export default function NoteListPage({text}){
    // List Item Click Handler
    const handleListItemClick = (id: string) => {
        alert(`${id} clicked!`);
    }

    return (
        <div className="noteListPage">
            <NoteListItem
                id="123"
                text="Taking notes is very important!"
                dateTimeText="1/25/2020 5:00 pm"
                onClick={handleListItemClick}
            />
        </div>
    )
}

NoteListPage.propTypes = {
    text: PropTypes.string.isRequired
}