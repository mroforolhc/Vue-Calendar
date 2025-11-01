import { capitalize } from 'vue';
import getDayOfThisWeek from './get-day-of-this-week';

export default function getWeekdays(locale: string) {
  const monday = getDayOfThisWeek(1);

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(date.getDate() + i);

    const wday = date.toLocaleDateString(locale, { weekday: 'short' });
    return capitalize(wday);
  });
}
