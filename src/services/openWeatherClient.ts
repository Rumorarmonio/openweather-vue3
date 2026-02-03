import axios, { AxiosError } from 'axios'

import { getOpenWeatherApiKey } from '@/env'
import type { OpenWeatherResponse } from '@/types/openWeather'

const httpClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 12_000,
})

type FetchWeatherByCityParams = {
  cityName: string
  lang?: string
  units?: 'metric' | 'imperial' | 'standard'
}

type FetchWeatherByCoordsParams = {
  latitude: number
  longitude: number
  lang?: string
  units?: 'metric' | 'imperial' | 'standard'
}

export type WeatherApiError =
  | { kind: 'missing_api_key' }
  | { kind: 'not_found' }
  | { kind: 'rate_limited' }
  | { kind: 'network' }
  | { kind: 'unknown'; message?: string }

function mapAxiosError(error: unknown): WeatherApiError {
  if (!axios.isAxiosError(error)) {
    return { kind: 'unknown' }
  }

  const axiosError = error as AxiosError<any>

  if (axiosError.code === 'ECONNABORTED') {
    return { kind: 'network' }
  }

  if (!axiosError.response) {
    return { kind: 'network' }
  }

  const status = axiosError.response.status

  if (status === 404) {
    return { kind: 'not_found' }
  }

  if (status === 429) {
    return { kind: 'rate_limited' }
  }

  const apiMessage =
    typeof axiosError.response.data?.message === 'string'
      ? axiosError.response.data.message
      : undefined

  return { kind: 'unknown', message: apiMessage }
}

function ensureApiKey(): string | null {
  const apiKey = getOpenWeatherApiKey()

  if (!apiKey) {
    return null
  }

  return apiKey
}

export async function fetchWeatherByCity(
  params: FetchWeatherByCityParams,
): Promise<OpenWeatherResponse> {
  const apiKey = ensureApiKey()

  if (!apiKey) {
    throw { kind: 'missing_api_key' } as WeatherApiError
  }

  const response = await httpClient.get<OpenWeatherResponse>('/weather', {
    params: {
      q: params.cityName,
      appid: apiKey,
      units: params.units ?? 'metric',
      lang: params.lang ?? 'ru',
    },
  })

  return response.data
}

export async function fetchWeatherByCoords(
  params: FetchWeatherByCoordsParams,
): Promise<OpenWeatherResponse> {
  const apiKey = ensureApiKey()

  if (!apiKey) {
    throw { kind: 'missing_api_key' } as WeatherApiError
  }

  const response = await httpClient.get<OpenWeatherResponse>('/weather', {
    params: {
      lat: params.latitude,
      lon: params.longitude,
      appid: apiKey,
      units: params.units ?? 'metric',
      lang: params.lang ?? 'ru',
    },
  })

  return response.data
}

export function toWeatherApiError(error: unknown): WeatherApiError {
  if (typeof error === 'object' && error && 'kind' in error) {
    return error as WeatherApiError
  }

  return mapAxiosError(error)
}
