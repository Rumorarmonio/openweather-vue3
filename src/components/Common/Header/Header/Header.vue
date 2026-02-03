<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import { getCurrentCoordinates } from '@/utils/geolocation'
import { useWeatherStore } from '@/stores/weather.store'
import CitySearch from '@/components/Common/Header/CitySearch/CitySearch.vue'
import { showWarningToast } from '@/utils/showToast'

const weatherStore = useWeatherStore()
const { isLoading } = storeToRefs(weatherStore)

async function handleUseMyLocation() {
  if (isLoading.value) {
    return
  }

  const result = await getCurrentCoordinates()

  if (result.status === 'error') {
    weatherStore.markBootstrapped()
    showWarningToast(result.message)
    return
  }

  await weatherStore.loadWeatherByCoords(result.latitude, result.longitude)
}

onMounted(async () => {
  await handleUseMyLocation()
})
</script>

<template>
  <header :class="$style.header">
    <div :class="[$style.inner, 'container']">
      <div :class="$style.titleBlock">
        <h1 :class="$style.title">Погода</h1>
        <p :class="$style.subtitle">По геолокации или по названию города</p>
      </div>

      <div :class="$style.actions">
        <CitySearch />

        <el-button
          :disabled="isLoading"
          @click="handleUseMyLocation"
        >
          Определить по геолокации
        </el-button>
      </div>
    </div>
  </header>
</template>

<style module lang="scss" src="./Header.module.scss" />
