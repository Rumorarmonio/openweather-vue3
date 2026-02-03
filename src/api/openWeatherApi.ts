import axios from 'axios'

import type { OpenWeatherGeoItem, OpenWeatherResponse } from '@/types/openWeather'
import type { CitySuggestion, WeatherData } from '@/types/weather'
import { mapAxiosErrorToCode, mapGeoResponseToCitySuggestions, mapWeatherResponseToWeatherData, } from '@/mappers/openWeather'

export type OpenWeatherErrorCode = 'NO_API_KEY' | 'NOT_FOUND' | 'NETWORK' | 'UNKNOWN'

const OPEN_WEATHER_BASE_URL = 'https://api.openweathermap.org'

type ApiSuccess = {
  ok: true
  data: WeatherData
}

type ApiError = {
  ok: false
  code: OpenWeatherErrorCode
}

type WeatherApiResult = ApiSuccess | ApiError

type QueryByString = {
  q: string
}

type QueryByCoords = {
  lat: string
  lon: string
}

type WeatherQueryParams = QueryByString | QueryByCoords

function getApiKey(): string | null {
  return process.env.OPENWEATHER_API_KEY ?? null
}

async function fetchWeather(params: WeatherQueryParams): Promise<WeatherApiResult> {
  const apiKey = getApiKey()

  if (!apiKey) {
    return {
      ok: false,
      code: 'NO_API_KEY',
    }
  }

  try {
    const response = await axios.get<OpenWeatherResponse>(
      `${OPEN_WEATHER_BASE_URL}/data/2.5/weather`,
      {
        params: {
          ...params,
          appid: apiKey,
          units: 'metric',
          lang: 'ru',
        },
      },
    )

    const mapped = mapWeatherResponseToWeatherData(response.data)

    if (!mapped) {
      return {
        ok: false,
        code: 'UNKNOWN',
      }
    }

    return {
      ok: true,
      data: mapped,
    }
  } catch (error) {
    return {
      ok: false,
      code: mapAxiosErrorToCode(error),
    }
  }
}

export async function fetchWeatherByCity(city: string): Promise<WeatherApiResult> {
  return fetchWeather({
    q: city,
  })
}

export async function fetchWeatherByCoords(
  latitude: number,
  longitude: number,
): Promise<WeatherApiResult> {
  return fetchWeather({
    lat: String(latitude),
    lon: String(longitude),
  })
}

export async function fetchCitySuggestions(query: string, limit = 5): Promise<CitySuggestion[]> {
  const apiKey = getApiKey()

  if (!apiKey) {
    return []
  }

  if (!query.trim()) {
    return []
  }

  try {
    const response = await axios.get<OpenWeatherGeoItem[]>(
      `${OPEN_WEATHER_BASE_URL}/geo/1.0/direct`,
      {
        params: {
          q: query,
          limit,
          appid: apiKey,
        },
      },
    )

    return mapGeoResponseToCitySuggestions(response.data)
  } catch {
    return []
  }
}
