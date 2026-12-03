import StatusMessage, { type StatusAction } from './StatusMessage';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { routes } from '../routing/routes';

type StatusKind = 'loading' | 'missing' | 'error' | 'notFound';

export default function RouteStatus({ kind, onRetry }: { kind: StatusKind; onRetry?: () => void }) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const title = { loading: 'loadingNote', missing: 'noteNotFound', error: 'noteLoadError', notFound: 'pageNotFound' }[kind];
    const message = { loading: 'loadingNoteMessage', missing: 'noteNotFoundMessage', error: 'noteLoadErrorMessage', notFound: 'pageNotFoundMessage' }[kind];

    const actions: StatusAction[] = [];
    if (kind === 'error' && onRetry) actions.push({ label: t('tryAgain'), onClick: onRetry });
    if (kind !== 'loading') actions.push({ label: t('returnToNotes'), onClick: () => navigate(routes.notes, { replace: true }) });
    return <StatusMessage kind={kind === 'loading' ? 'loading' : kind === 'error' ? 'error' : 'info'} title={t(title)} message={t(message)} actions={actions} />;
}
