import crypto from 'node:crypto'
import path from 'node:path'

// Создаёт классы вида WeatherCard__topRow-KzX
export function createGetLocalIdent(isProd) {
  return (loaderContext, _localIdentName, localName) => {
    const resourcePath = loaderContext.resourcePath || ''
    const parsed = path.parse(resourcePath)

    const baseName = (parsed.name || 'component').replace(/\.module$/, '')

    const fullHash = crypto
      .createHash('md5')
      .update(`${resourcePath}:${localName}`)
      .digest('base64url')

    if (isProd) {
      return fullHash.slice(0, 5)
    }

    return `${baseName}__${localName}-${fullHash.slice(0, 3)}`
  }
}
