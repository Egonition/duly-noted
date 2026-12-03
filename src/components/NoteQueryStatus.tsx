import { useTranslation } from 'react-i18next';
import { useNoteContext } from '../context/useNoteContext';
import StatusMessage from './StatusMessage';

export default function NoteQueryStatus() {
    const { loading, refreshing, queryError, hasLoaded, retryNotes } = useNoteContext();
    const { t } = useTranslation();
    if (loading) {
        return refreshing
            ? <StatusMessage kind="loading" title={t('refreshingNotes')} compact />
            : <StatusMessage kind="loading" title={t('loadingNotes')} message={t('loadingNotesMessage')} />;
    }
    if (queryError) {
        return <StatusMessage kind="error" title={t('notesLoadError')}
            message={t(hasLoaded ? 'notesRefreshErrorMessage' : 'notesLoadErrorMessage')}
            actions={[{ label: t('tryAgain'), onClick: () => { void retryNotes(); } }]} />;
    }
    return null;
}
