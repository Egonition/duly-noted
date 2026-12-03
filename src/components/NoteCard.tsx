import "../theme/variables.css";
import type { ReactNode } from 'react';

interface NoteCardProps {
  children: ReactNode;
  stacked?: boolean;
}

export default function NoteCard({ children, stacked = false }: NoteCardProps) {
  return (
    <div className={stacked ? "note-card note-card--stacked" : "note-card"}>
      {children}
    </div>
  );
}
