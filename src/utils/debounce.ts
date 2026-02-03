export function debounce(handler: (...args: any[]) => void, waitMs: number) {
  let timerId: ReturnType<typeof setTimeout> | undefined

  const debounced = (...args: any[]) => {
    if (timerId !== undefined) {
      clearTimeout(timerId)
    }

    timerId = setTimeout(() => {
      timerId = undefined
      handler(...args)
    }, waitMs)
  }

  debounced.cancel = () => {
    if (timerId !== undefined) {
      clearTimeout(timerId)
      timerId = undefined
    }
  }

  return debounced
}
