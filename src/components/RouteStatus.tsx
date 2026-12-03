import { IonButton, IonSpinner } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { routes } from '../routing/routes';

type StatusKind = 'loading' | 'missing' | 'error' | 'notFound';

export default function RouteStatus({ kind }: { kind: StatusKind }) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const title = { loading: 'loadingNote', missing: 'noteNotFound', error: 'noteLoadError', notFound: 'pageNotFound' }[kind];
    const message = { loading: 'loadingNoteMessage', missing: 'noteNotFoundMessage', error: 'noteLoadErrorMessage', notFound: 'pageNotFoundMessage' }[kind];

    return (
        <section className="ion-padding ion-text-center">
            <div role={kind === 'error' ? 'alert' : 'status'}>
                {kind === 'loading' && <IonSpinner aria-hidden="true" />}
                <h2>{t(title)}</h2>
                <p>{t(message)}</p>
            </div>
            {kind !== 'loading' && (
                <IonButton onClick={() => navigate(routes.notes, { replace: true })}>
                    {t('returnToNotes')}
                </IonButton>
            )}
        </section>
    );
}
