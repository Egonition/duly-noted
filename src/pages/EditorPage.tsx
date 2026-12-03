import { useState } from 'react';
import { useIonViewDidLeave } from '@ionic/react';
import { useParams } from 'react-router-dom';
import NoteEditPage from '../components/NoteEditPage';
import PageLayout from '../components/PageLayout';
import { useTranslation } from 'react-i18next';

export default function EditorPage() {
    const { t } = useTranslation();
    const { id } = useParams<{ id: string }>();
    const [editorSession, setEditorSession] = useState(0);

    useIonViewDidLeave(() => {
        setEditorSession(previous => previous + 1);
    });

    return (
        <PageLayout title={t("addNewNote")} condensed>
            <NoteEditPage
                key={editorSession}
                noteId={id}
            />
        </PageLayout>
    );
}