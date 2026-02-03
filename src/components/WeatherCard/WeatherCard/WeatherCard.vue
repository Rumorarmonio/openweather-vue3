<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useWeatherStore } from '@/stores/weather.store'

import WeatherCardSkeleton from '@/components/WeatherCard/WeatherCardSkeleton/WeatherCardSkeleton.vue'
import WeatherCardContent from '@/components/WeatherCard/WeatherCardContent/WeatherCardContent.vue'
import WeatherCardEmpty from '@/components/WeatherCard/WeatherCardEmpty/WeatherCardEmpty.vue'

const weatherStore = useWeatherStore()
const { weather, isLoading, hasBootstrapped } = storeToRefs(weatherStore)

const shouldShowSkeleton = computed(() => {
  return isLoading.value || !hasBootstrapped.value
})
</script>

<template>
  <el-card
    :class="$style.card"
    shadow="never"
  >
    <el-skeleton
      animated
      :loading="shouldShowSkeleton"
      :class="$style.skeleton"
    >
      <template #template>
        <div :class="$style.body">
          <div :class="$style.topRow">
            <div :class="$style.titleColumn">
              <WeatherCardSkeleton section="title" />
            </div>

            <div :class="$style.iconWrap">
              <WeatherCardSkeleton section="icon" />
            </div>
          </div>

          <div :class="$style.temperatureRow">
            <WeatherCardSkeleton section="temperature" />
          </div>

          <div :class="$style.metrics">
            <div :class="$style.metric">
              <WeatherCardSkeleton section="humidity" />
            </div>

            <div :class="$style.metric">
              <WeatherCardSkeleton section="wind" />
            </div>
          </div>
        </div>
      </template>

      <template #default>
        <div :class="$style.body">
          <template v-if="weather">
            <div :class="$style.topRow">
              <div :class="$style.titleColumn">
                <WeatherCardContent
                  :weather="weather"
                  section="title"
                />
              </div>

              <div :class="$style.iconWrap">
                <WeatherCardContent
                  :weather="weather"
                  section="icon"
                />
              </div>
            </div>

            <div :class="$style.temperatureRow">
              <WeatherCardContent
                :weather="weather"
                section="temperature"
              />
            </div>

            <div :class="$style.metrics">
              <div :class="$style.metric">
                <WeatherCardContent
                  :weather="weather"
                  section="humidity"
                />
              </div>

              <div :class="$style.metric">
                <WeatherCardContent
                  :weather="weather"
                  section="wind"
                />
              </div>
            </div>
          </template>

          <WeatherCardEmpty
            v-else
            section="hint"
          />
        </div>
      </template>
    </el-skeleton>
  </el-card>
</template>

<style module lang="scss" src="./WeatherCard.module.scss" />
