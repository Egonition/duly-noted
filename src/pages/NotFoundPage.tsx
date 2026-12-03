import { useTranslation } from 'react-i18next';
import PageLayout from '../components/PageLayout';
import RouteStatus from '../components/RouteStatus';

export default function NotFoundPage() {
    const { t } = useTranslation();
    return <PageLayout title={t('pageNotFound')}><RouteStatus kind="notFound" /></PageLayout>;
}
