export default function EmptyState({ message, editor = false }: { message: string; editor?: boolean }) {
  if (editor) {
    return <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>{message}</div>;
  }
  return <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>{message}</p>;
}
