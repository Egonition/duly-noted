import { useTranslation } from 'react-i18next';

interface NoteEditorActionsProps {
  pending: boolean;
  hasSelectedNote: boolean;
  onSave: () => void;
  onCancel: () => void;
  onArchive: () => void;
  onDelete: () => void;
  onShare: () => void;
}

export default function NoteEditorActions({
  pending, hasSelectedNote, onSave, onCancel, onArchive, onDelete, onShare,
}: NoteEditorActionsProps) {
  const { t } = useTranslation();
  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          disabled={pending}
          onClick={onSave}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#3880ff', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {t("save")}
        </button>
        <button
          disabled={pending}
          onClick={onCancel}
          style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#ccc', color: '#222', border: 'none', cursor: 'pointer' }}
        >
          {t("cancel")}
        </button>

        {hasSelectedNote && (
          <>
            <button
          disabled={pending}
              onClick={onArchive}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#10dc60', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("archive")}
            </button>
            <button
          disabled={pending}
              onClick={onDelete}
              style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#eb445a', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              {t("delete")}
            </button>
          </>
        )}

        {hasSelectedNote && (
          <button
          disabled={pending}
            onClick={onShare}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              background: '#5260ff',
              color: '#fff',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {t("Share")}
          </button>
        )}
      </div>
  );
}
