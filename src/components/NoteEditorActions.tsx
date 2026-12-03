import "../theme/variables.css";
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
    <div className="editor-actions">
        <button
          disabled={pending}
          onClick={onSave}
          className="action-button action-primary"
        >
          {t("save")}
        </button>
        <button
          disabled={pending}
          onClick={onCancel}
          className="action-button action-secondary"
        >
          {t("cancel")}
        </button>

        {hasSelectedNote && (
          <>
            <button
          disabled={pending}
              onClick={onArchive}
              className="action-button action-secondary"
            >
              {t("archive")}
            </button>
            <button
          disabled={pending}
              onClick={onDelete}
              className="action-button action-danger"
            >
              {t("delete")}
            </button>
          </>
        )}

        {hasSelectedNote && (
          <button
          disabled={pending}
            onClick={onShare}
            className="action-button action-secondary"
          >
            {t("share")}
          </button>
        )}
      </div>
  );
}
