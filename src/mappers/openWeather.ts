import type { OpenWeatherGeoItem, OpenWeatherResponse } from '@/types/openWeather'
import type { CitySuggestion } from '@/types/weather'
import { WeatherData } from '@/types/weather'
import axios from 'axios'
import { OpenWeatherErrorCode } from '@/api/openWeatherApi'
import { countryNameMap } from '@/mappers/countryNameMap'

export function mapWeatherResponseToWeatherData(data: OpenWeatherResponse): WeatherData | null {
  const weatherItem = data.weather?.[0]

  if (!weatherItem) {
    return null
  }

  return {
    city: data.name,
    country: data.sys?.country,
    temperatureC: Math.round(data.main.temp),
    feelsLikeC: Math.round(data.main.feels_like),
    description: weatherItem.description,
    iconCode: weatherItem.icon,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
  }
}

export function mapAxiosErrorToCode(error: unknown): OpenWeatherErrorCode {
  if (!axios.isAxiosError(error)) {
    return 'UNKNOWN'
  }

  const status = error.response?.status

  if (status === 404) {
    return 'NOT_FOUND'
  }

  return 'NETWORK'
}

function getCountryLabel(countryCode: string): string {
  const normalizedCode = countryCode.trim().toUpperCase()

  return countryNameMap[normalizedCode] ?? normalizedCode
}

function buildCityLabel(item: OpenWeatherGeoItem): string {
  const name = item.local_names?.ru ?? item.name
  const country = getCountryLabel(item.country)

  return `${name}, ${country}`
}

export function mapGeoResponseToCitySuggestions(items: OpenWeatherGeoItem[]): CitySuggestion[] {
  return items.map((item) => {
    const name = item.local_names?.ru ?? item.name
    const label = buildCityLabel(item)

    return {
      value: label,
      label,
      name,
      country: getCountryLabel(item.country),
      state: item.state,
      latitude: item.lat,
      longitude: item.lon,
    }
  })
}
