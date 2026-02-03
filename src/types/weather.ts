export type WeatherData = {
  city: string
  country?: string
  temperatureC: number
  feelsLikeC: number
  description: string
  iconCode: string
  humidity: number
  windSpeed: number
}

export type CitySuggestion = {
  value: string
  label: string
  name: string
  country: string
  state?: string
  latitude: number
  longitude: number
}
