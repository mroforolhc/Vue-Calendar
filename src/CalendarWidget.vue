<script setup lang="ts">
import { capitalize, computed, ref } from 'vue';
import getWeekdays from './helpers/get-weekdays';
import getDayOfThisWeek from './helpers/get-day-of-this-week';

interface Props {
  initialDate?: string;
  locale: string;
}

const props = defineProps<Props>();

const currentDate = ref(props.initialDate ? new Date(props.initialDate) : new Date());

const date = new Date(currentDate.value);
date.setHours(0, 0, 0, 0);

const activeDate = ref<Date | null>(date);

const header = computed(() => {
  const monthString = currentDate.value.toLocaleDateString(props.locale, {
    month: 'long',
    year: 'numeric',
  });
  return capitalize(monthString);
});

const firstMondayOfMonth = computed(() => {
  const date = new Date(currentDate.value);
  date.setDate(1);

  return getDayOfThisWeek(1, date);
});

const lastSundayOfMonth = computed(() => {
  const date = new Date(currentDate.value);
  date.setMonth(date.getMonth() + 1);
  date.setDate(0);

  return getDayOfThisWeek(0, date);
});

const weekdays = computed(() => getWeekdays(props.locale));

const days = computed(() => {
  const dates = [];

  const current = new Date(firstMondayOfMonth.value);
  const end = new Date(lastSundayOfMonth.value);

  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }

  return dates;
});

function handlePrev() {
  const date = new Date(currentDate.value);
  date.setMonth(date.getMonth() - 1);

  currentDate.value = date;
}

function handleNext() {
  const date = new Date(currentDate.value);
  date.setMonth(date.getMonth() + 1);

  currentDate.value = date;
}

function handleClick(day: Date) {
  if (activeDate.value?.getTime() === day.getTime()) {
    activeDate.value = null;
  } else {
    activeDate.value = new Date(day);
  }
}
</script>

<template>
  <div class="widget">
    <div class="header">
      <button class="prev" @click="handlePrev">{{ '<' }}</button>
      <div>{{ header }}</div>
      <button class="next" @click="handleNext">{{ '>' }}</button>
    </div>
    <div class="body">
      <div class="weekdays">
        <div class="weekday" v-for="wday in weekdays" :key="wday">
          {{ wday }}
        </div>
      </div>

      <div class="days">
        <button
          class="day"
          :class="{ active: day.getTime() === activeDate?.getTime() }"
          :disabled="day.getMonth() !== currentDate.getMonth()"
          v-for="day in days"
          :key="day.getTime()"
          @click="handleClick(day)"
        >
          {{ day.getDate() }}
        </button>
      </div>
    </div>
  </div>

  <div class="output" v-if="activeDate">
    {{
      activeDate.toLocaleDateString(props.locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: '2-digit',
      })
    }}
  </div>
</template>

<style lang="scss" scoped>
.widget {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: fit-content;
  border: 1px solid gray;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  font-size: 20px;
}

button {
  background-color: transparent;
  padding: 0;
  border: 0;
  cursor: pointer;
  user-select: none;
}

.prev,
.next {
  padding: 5px 10px;
  background-color: cadetblue;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 35px);
}

.weekday {
  justify-self: center;
  align-self: center;
}

.days {
  display: grid;
  grid-template-columns: repeat(7, 35px);
}

.day {
  padding: 10px;
  transition:
    background-color 0.3s,
    border-radius 0.3s;

  &:not(:disabled).active {
    background-color: red;
    color: white;
    border-radius: 100%;
  }
}

.output {
  margin-top: 20px;
}
</style>
