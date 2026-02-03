import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import {
  fetchCitySuggestions,
  fetchWeatherByCity,
  fetchWeatherByCoords,
} from '@/api/openWeatherApi'
import { debounce } from '@/utils/debounce'
import { showErrorToast } from '@/utils/showToast'
import type { CitySuggestion, WeatherData } from '@/types/weather'

export type { CitySuggestion, WeatherData } from '@/types/weather'

export const useWeatherStore = defineStore('weather', () => {
  const weather = ref<WeatherData | null>(null)
  const isLoading = ref(false)

  const citySuggestions = ref<CitySuggestion[]>([])

  const suggestQueryActive = ref(false)
  const suggestInFlightCount = ref(0)

  const isSuggestLoading = computed(() => {
    return suggestQueryActive.value && suggestInFlightCount.value > 0
  })

  let suggestRequestId = 0

  const hasWeather = computed(() => weather.value !== null)

  const hasBootstrapped = ref(false)

  function markBootstrapped() {
    hasBootstrapped.value = true
  }

  const WEATHER_ERRORS: Record<string, string> = {
    NO_API_KEY: 'Не задан API ключ OpenWeatherMap (OPENWEATHER_API_KEY в .env).',
    NOT_FOUND: 'Город не найден.',
    NETWORK: 'Ошибка API OpenWeatherMap или сети.',
  }

  function showWeatherError(code: string) {
    showErrorToast(WEATHER_ERRORS[code] ?? 'Не удалось получить данные о погоде.')
  }

  async function loadWeatherByCity(cityRaw: string) {
    const city = cityRaw.trim()

    if (!city) {
      showErrorToast('Введите название города.')
      weather.value = null
      markBootstrapped()
      return
    }

    isLoading.value = true

    try {
      const result = await fetchWeatherByCity(city)

      if (!result.ok) {
        showWeatherError(result.code)
        weather.value = null
        return
      }

      weather.value = result.data
    } finally {
      isLoading.value = false
      markBootstrapped()
    }
  }

  async function loadWeatherByCoords(latitude: number, longitude: number) {
    isLoading.value = true

    try {
      const result = await fetchWeatherByCoords(latitude, longitude)

      if (!result.ok) {
        showWeatherError(result.code)
        weather.value = null
        return
      }

      weather.value = result.data
    } finally {
      isLoading.value = false
      markBootstrapped()
    }
  }

  const runSuggestDebounced = debounce(
    async (query: string, requestId: number, callback: (items: CitySuggestion[]) => void) => {
      suggestInFlightCount.value += 1

      try {
        const items = await fetchCitySuggestions(query)

        if (requestId !== suggestRequestId) {
          return
        }

        citySuggestions.value = items
        callback(items)
      } finally {
        suggestInFlightCount.value = Math.max(0, suggestInFlightCount.value - 1)
      }
    },
    350,
  )

  function requestCitySuggestionsDebounced(
    queryRaw: string,
    callback: (items: CitySuggestion[]) => void,
  ) {
    const query = queryRaw.trim()
    const requestId = ++suggestRequestId

    suggestQueryActive.value = query.length >= 2

    if (!suggestQueryActive.value) {
      runSuggestDebounced.cancel()
      citySuggestions.value = []
      callback([])
      return
    }

    citySuggestions.value = []
    callback([])

    runSuggestDebounced(query, requestId, callback)
  }

  return {
    weather,
    isLoading,
    hasWeather,

    hasBootstrapped,
    markBootstrapped,

    loadWeatherByCity,
    loadWeatherByCoords,

    citySuggestions,
    isSuggestLoading,
    requestCitySuggestionsDebounced,
  }
})
