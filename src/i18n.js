import { createI18n } from 'vue-i18n';

const messages = {};
const modules = import.meta.glob('./locales/*.json', { eager: true });
for (const path in modules) {
  const matched = path.match(/([a-z0-9]+)\.json$/i);
  if (matched) messages[matched[1]] = modules[path].default;
}

export default createI18n({
  legacy: true,
  locale: import.meta.env.VITE_I18N_LOCALE || 'en',
  fallbackLocale: import.meta.env.VITE_I18N_FALLBACK_LOCALE || 'en',
  messages,
});
