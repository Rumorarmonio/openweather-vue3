// Декларации типов для импортов, чтобы TypeScript не ругался на "Cannot find module '@/App.vue' or its corresponding type declarations".
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  import { AnyObject } from '@/types/AnyObject'

  const component: DefineComponent<AnyObject, AnyObject, any>
  export default component
}

declare module '*.module.scss' {
  const classes: Record<string, string>
  export default classes
}

declare const process: {
  env: {
    OPENWEATHER_API_KEY?: string
  }
}
