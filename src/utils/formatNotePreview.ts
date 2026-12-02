export function formatNotePreview(text: string): string {
  if (!text.trim()) return "No note text";
  return text.length > 200 ? text.substring(0, 200).trimEnd() + "..." : text;
}
