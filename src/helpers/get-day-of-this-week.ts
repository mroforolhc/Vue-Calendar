export default function getDayOfThisWeek(weekday: number, date?: Date) {
  const today = date ?? new Date();
  const todayDay = today.getDay();

  const normalizedToday = todayDay === 0 ? 6 : todayDay - 1;
  const normalizedWeekday = weekday === 0 ? 6 : weekday - 1;

  const dayOffset = normalizedToday - normalizedWeekday;

  const newDate = new Date(today);
  newDate.setDate(today.getDate() - dayOffset);
  newDate.setHours(0, 0, 0, 0);

  return newDate;
}
