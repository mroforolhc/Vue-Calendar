<script setup lang="ts">
import { ref } from 'vue';
import CalendarWidget from './CalendarWidget.vue';

const currentLocale = ref('ru-RU');
const locales = [
  { label: 'Русский', value: 'ru-RU' },
  { label: 'Английский', value: 'en' },
];
</script>

<template>
  <select class="locale" v-model="currentLocale">
    <option v-for="locale in locales" :key="locale.value" :value="locale.value">
      {{ locale.label }}
    </option>
  </select>

  <CalendarWidget :initial-date="'2001-09-11'" :locale="currentLocale" />
</template>

<style scoped>
.locale {
  margin-bottom: 20px;
}
</style>
