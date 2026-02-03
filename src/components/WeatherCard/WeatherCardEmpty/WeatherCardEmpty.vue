<script setup lang="ts"></script>

<template>
  <div :class="$style.empty">
    <p :class="$style.emptyTitle">Нет данных</p>
    <p :class="$style.emptyText">Разрешите геолокацию или введите существующий город в поиске.</p>
  </div>
</template>

<style module lang="scss" src="./WeatherCardEmpty.module.scss" />
