import NoteEditPage from '../components/NoteEditPage';
import PageLayout from '../components/PageLayout';
import { useTranslation } from 'react-i18next';

export default function Tab2() {
  const { t } = useTranslation();
  return (
    <PageLayout title={t("addNewNote")} condensed>
      <NoteEditPage />
    </PageLayout>
  );
}
