export const isProd = __IS_PROD__
export const isDev = __IS_DEV__
export const isDebugEnabled = __DEBUG__

export function getOpenWeatherApiKey(): string {
  const apiKey = process.env.OPENWEATHER_API_KEY?.trim() ?? ''

  if (!apiKey) {
    return ''
  }

  return apiKey
}
