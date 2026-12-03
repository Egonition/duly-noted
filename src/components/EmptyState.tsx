import "../theme/variables.css";
export default function EmptyState({ message, editor = false }: { message: string; editor?: boolean }) {
  if (editor) {
    return <div className="empty-state">{message}</div>;
  }
  return <p className="empty-state">{message}</p>;
}
