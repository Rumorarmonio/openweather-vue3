type GeolocationSuccess = {
  status: 'success'
  latitude: number
  longitude: number
}

type GeolocationError = {
  status: 'error'
  message: string
}

export type GeolocationResult = GeolocationSuccess | GeolocationError

export async function getCurrentCoordinates(): Promise<GeolocationResult> {
  if (!('geolocation' in navigator)) {
    return {
      status: 'error',
      message: 'Геолокация не поддерживается этим браузером.',
    }
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          status: 'success',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      },
      (error) => {
        const defaultMessage = 'Ошибка геолокации. Попробуйте ещё раз или введите город вручную.'

        const messageByCode: Record<number, string> = {
          [error.PERMISSION_DENIED]:
            'Доступ к геолокации запрещён. Разрешите доступ или воспользуйтесь поиском по городу.',
          [error.POSITION_UNAVAILABLE]:
            'Не удалось определить местоположение. Попробуйте ещё раз или введите город вручную.',
          [error.TIMEOUT]: 'Запрос геолокации превысил таймаут. Попробуйте ещё раз.',
        }

        const message = messageByCode[error.code] ?? defaultMessage

        resolve({
          status: 'error',
          message,
        })
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      },
    )
  })
}
