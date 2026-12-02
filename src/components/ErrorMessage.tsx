export default function ErrorMessage({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" style={{
      color: '#991b1b',
      backgroundColor: '#fef2f2',
      border: '1px solid #fecaca',
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '16px',
      fontSize: '14px'
    }}>
      {message}
    </p>
  );
}
