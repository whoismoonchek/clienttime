const { app } = require('electron');

const LANGUAGES = ['en', 'pl', 'uk', 'ru'];

// Texts of the native Windows dialogs. Everything else is in renderer/js/texts.js
const DIALOG_TEXTS = {
  en: { exportTitle: 'Export a ClientTime backup', importTitle: 'Import a ClientTime backup', json: 'JSON files', all: 'All files' },
  pl: { exportTitle: 'Eksport kopii zapasowej ClientTime', importTitle: 'Import kopii zapasowej ClientTime', json: 'Pliki JSON', all: 'Wszystkie pliki' },
  uk: { exportTitle: 'Експорт резервної копії ClientTime', importTitle: 'Імпорт резервної копії ClientTime', json: 'Файли JSON', all: 'Усі файли' },
  ru: { exportTitle: 'Экспорт бэкапа ClientTime', importTitle: 'Импорт бэкапа ClientTime', json: 'JSON файлы', all: 'Все файлы' }
};

// The language picked in the app, else the first Windows language we have, else English
function resolveLanguage(saved) {
  if (LANGUAGES.includes(saved)) return saved;
  const system = app.getPreferredSystemLanguages().map((tag) => tag.toLowerCase().split('-')[0]);
  return system.find((id) => LANGUAGES.includes(id)) || 'en';
}

module.exports = { LANGUAGES, DIALOG_TEXTS, resolveLanguage };
