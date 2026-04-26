import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages: {}
})

const localeModules = {
  'zh-CN': () => import('./locales/zh-CN.json'),
  'en-US': () => import('./locales/en-US.json')
}

export async function loadLocaleMessages(locale) {
  if (!i18n.global.availableLocales.includes(locale)) {
    try {
      const fn = localeModules[locale]
      if (fn) {
        const msgs = await fn()
        i18n.global.setLocaleMessage(locale, msgs.default || msgs)
      }
    } catch (e) {
      console.warn(`Failed to load locale: ${locale}`)
    }
  }
  i18n.global.locale.value = locale
  document.documentElement.lang = locale
}

loadLocaleMessages('zh-CN')

export default i18n
