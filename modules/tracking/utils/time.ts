import { differenceInSeconds, format } from "date-fns";

export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

export function getElapsedSeconds(startedAt: Date): number {
  return differenceInSeconds(new Date(), startedAt);
}

export function formatActivityDate(date: Date): string {
  return format(date, "dd MMM yyyy");
}
