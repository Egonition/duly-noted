import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export function formatDate(date: string): string {
  const value = dayjs(date);
  return value.isAfter(dayjs().subtract(7, "day"))
    ? value.fromNow()
    : value.format("h:mm a on M/D/YYYY");
}

export function formatArchivedDate(date: string): string {
  return new Date(date).toLocaleString();
}
