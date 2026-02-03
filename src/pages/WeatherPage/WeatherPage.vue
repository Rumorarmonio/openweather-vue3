<script setup lang="ts">
import WeatherCard from '@/components/WeatherCard/WeatherCard/WeatherCard.vue'
</script>

<template>
  <section :class="[$style.content, 'container']">
    <WeatherCard />
  </section>
</template>

<style module lang="scss" src="./WeatherPage.module.scss" />
