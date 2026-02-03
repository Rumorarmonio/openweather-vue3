import { ElMessage } from 'element-plus'

type ToastKind = 'error' | 'warning' | 'success' | 'info'

type ToastOptions = {
  duration?: number
}

export function showToast(kind: ToastKind, message: string, options: ToastOptions = {}) {
  ElMessage.closeAll()

  ElMessage({
    type: kind,
    message,
    showClose: false,
    duration: options.duration ?? 3500,
  })
}

export function showErrorToast(message: string, options?: ToastOptions) {
  showToast('error', message, options)
}

export function showWarningToast(message: string, options?: ToastOptions) {
  showToast('warning', message, options)
}
