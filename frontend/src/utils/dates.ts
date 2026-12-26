export function getWeekStart(date: string, weekStartsOn: number = 1): string {

  const day = new Date(`${date}T00:00:00Z`);

  const offset =
    (day.getUTCDay() - weekStartsOn + 7) % 7;

  day.setUTCDate(day.getUTCDate() - offset);

  return day.toISOString().slice(0, 10);

}



export function countCalendarWeeks(startDate: string, endDate: string, weekStartsOn: number = 1): number {

  if (endDate < startDate) return 0;

  const firstWeek = Date.parse(
    getWeekStart(startDate, weekStartsOn)
  );

  const lastWeek = Date.parse(
    getWeekStart(endDate, weekStartsOn)
  );

  const millisecondsPerWeek = 7 * 24 * 60 * 60 * 1000;

  return (lastWeek - firstWeek) / millisecondsPerWeek + 1;

}




export function getTodayDate(): string {

  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;

}