<script setup lang="ts">
const currentYear: number = new Date().getFullYear()
</script>

<template>
  <footer :class="$style.footer">
    <div :class="[$style.inner, 'container']">
      <span>Источник данных: OpenWeatherMap</span>
      <span>{{ currentYear }}</span>
    </div>
  </footer>
</template>

<style module lang="scss" src="./Footer.module.scss" />
