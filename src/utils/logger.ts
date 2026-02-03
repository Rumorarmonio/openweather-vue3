import { isDebugEnabled, isDev } from '@/env'

const debug = isDev && isDebugEnabled

if (debug) {
  console.info('[debug] Debug messages enabled')
}

type Logger = typeof console.log

const noop: Logger = () => {}

export const log: Logger = debug ? console.log : noop
export const warn: Logger = debug ? console.warn : noop
export const error: Logger = console.error // ошибки логируем всегда
