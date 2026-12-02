import type { ReactNode } from 'react';

interface NoteCardProps {
  children: ReactNode;
  stacked?: boolean;
}

export default function NoteCard({ children, stacked = false }: NoteCardProps) {
  return (
    <div style={{
      ...(stacked ? { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } : {}),
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      padding: '12px 16px',
      marginBottom: '12px',
      cursor: 'pointer',
      transition: 'transform 0.1s',
      color: '#222'
    }}>
      {children}
    </div>
  );
}
