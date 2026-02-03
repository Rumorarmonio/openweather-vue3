<script setup lang="ts">
import { computed } from 'vue'

import type { WeatherData } from '@/stores/weather.store'

type ContentSection = 'title' | 'icon' | 'temperature' | 'humidity' | 'wind'

type Props = {
  weather: WeatherData
  section: ContentSection
}

const props = defineProps<Props>()

function formatTemperature(valueC: number): string {
  return `${valueC}°C`
}

function formatHumidity(value: number): string {
  return `${value}%`
}

function formatWindSpeed(value: number): string {
  return `${value} м/с`
}

function getIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

const locationText = computed(() => {
  return props.weather.country
    ? `${props.weather.city}, ${props.weather.country}`
    : props.weather.city
})

const iconUrl = computed(() => getIconUrl(props.weather.iconCode))

const temperatureText = computed(() => formatTemperature(props.weather.temperatureC))
const feelsLikeText = computed(() => formatTemperature(props.weather.feelsLikeC))

const humidityText = computed(() => formatHumidity(props.weather.humidity))
const windText = computed(() => formatWindSpeed(props.weather.windSpeed))
</script>

<template>
  <template v-if="section === 'title'">
    <h2 :class="$style.location">
      {{ locationText }}
    </h2>
    <p :class="$style.description">
      {{ weather.description }}
    </p>
  </template>

  <template v-else-if="section === 'icon'">
    <img
      :src="iconUrl"
      alt=""
      :class="$style.icon"
    >
  </template>

  <template v-else-if="section === 'temperature'">
    <div :class="$style.temperature">
      {{ temperatureText }}
    </div>
    <div :class="$style.feelsLike">
      Ощущается как {{ feelsLikeText }}
    </div>
  </template>

  <template v-else-if="section === 'humidity'">
    <span :class="$style.metricLabel">Влажность</span>
    <span :class="$style.metricValue">{{ humidityText }}</span>
  </template>

  <template v-else>
    <span :class="$style.metricLabel">Ветер</span>
    <span :class="$style.metricValue">{{ windText }}</span>
  </template>
</template>

<style module lang="scss" src="./WeatherCardContent.module.scss" />
