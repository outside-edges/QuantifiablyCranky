// ------------------------------------------------------------
// DURATION: HH:MM:SS
export function formatDuration(seconds: number): string {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  return [
    hours,
    String(minutes).padStart(2, "0"),
    String(secs).padStart(2, "0")
  ].join(":");
}



// ------------------------------------------------------------
// DATE DISPLAY: YYYY-MM-DD
export function formatDate(value: string | number | Date): string {
  return new Date(value).toISOString().slice(0, 10);
}