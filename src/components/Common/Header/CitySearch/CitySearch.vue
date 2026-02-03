<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import { type CitySuggestion, useWeatherStore } from '@/stores/weather.store'

const weatherStore = useWeatherStore()
const { isLoading, isSuggestLoading } = storeToRefs(weatherStore)

const cityInputValue = ref('')

function fetchSuggestions(queryString: string, callback: (items: CitySuggestion[]) => void) {
  weatherStore.requestCitySuggestionsDebounced(queryString, callback)
}

async function handleSuggestionSelect(item: CitySuggestion) {
  if (isLoading.value) {
    return
  }

  cityInputValue.value = item.value
  await weatherStore.loadWeatherByCoords(item.latitude, item.longitude)
}

async function handleSearch() {
  if (isLoading.value) {
    return
  }

  weatherStore.markBootstrapped()
  await weatherStore.loadWeatherByCity(cityInputValue.value)
}
</script>

<template>
  <div :class="$style.searchRow">
    <el-autocomplete
      v-model="cityInputValue"
      :fetch-suggestions="fetchSuggestions"
      placeholder="Введите город"
      clearable
      :trigger-on-focus="false"
      :disabled="isLoading"
      :loading="isSuggestLoading"
      :class="$style.searchInput"
      :popper-class="$style.autocompletePopper"
      @select="handleSuggestionSelect"
      @keyup.enter="handleSearch"
    />

    <el-button
      type="primary"
      :loading="isLoading"
      :disabled="isLoading"
      :class="$style.searchButton"
      @click="handleSearch"
    >
      Найти
    </el-button>
  </div>
</template>

<style module lang="scss" src="./CitySearch.module.scss" />
