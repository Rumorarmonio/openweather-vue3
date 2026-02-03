export type OpenWeatherResponse = {
  name: string
  sys?: {
    country?: string
  }
  main: {
    temp: number
    feels_like: number
    humidity: number
  }
  weather: {
    description: string
    icon: string
  }[]
  wind: {
    speed: number
  }
}

export type OpenWeatherGeoItem = {
  name: string
  lat: number
  lon: number
  country: string
  state?: string
  local_names?: Record<string, string>
}

export type OpenWeatherCurrentWeatherFull = OpenWeatherResponse & {
  coord?: {
    lon: number
    lat: number
  }
  timezone?: number
  id?: number
  dt?: number
  visibility?: number
  clouds?: {
    all: number
  }
  base?: string
  cod?: number
  main: OpenWeatherResponse['main'] & {
    pressure?: number
    temp_min?: number
    temp_max?: number
  }
}
