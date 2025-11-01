import getLocale from './get-locale';
import getDayOfThisWeek from './get-day-of-this-week';
import { capitalize } from 'vue';

export default function getWeekdays() {
  const monday = getDayOfThisWeek(1);

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(date.getDate() + i);

    const wday = date.toLocaleDateString(getLocale(), { weekday: 'short' });
    return capitalize(wday);
  });
}
