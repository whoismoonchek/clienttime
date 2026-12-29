// Every text of the interface. City names are in zone-names.js. To add a language, translate both
// and add the language to LANGUAGES in i18n.js and in src/main/language.js
export const TEXTS = {
  en: {
    appTitle: 'ClientTime: what time it is for your clients',
    minimize: 'Minimize', maximize: 'Maximize', restore: 'Restore', close: 'Close', closeEsc: 'Close (Esc)', undo: 'Undo', cancel: 'Cancel', save: 'Save', edit: 'Edit', remove: 'Delete',
    settings: 'Settings', language: 'Language', themes: 'Themes', glow: 'Background glow', exportJson: 'Export JSON', importJson: 'Import JSON', search: 'Search (Ctrl+K)',
    newClient: 'New client', editClient: 'Edit client', addClient: 'Add a client', namePlaceholder: 'Client or channel name', notePlaceholder: 'Note (leave empty to show the city)', zonePlaceholder: 'Time zone: New York, California, EST...', zoneNotFound: 'Time zone not found', color: 'Color {color}',
    emptyTitle: 'No clients yet', emptyText: 'Press “+” to add the first time zone.', yesterday: 'yesterday', tomorrow: 'tomorrow', world: 'World',
    cardTitle: '{city} ({offset}) · Difference: {diff}', hours: '{h} h', hoursMinutes: '{h} h {m} min',
    searchPlaceholder: 'Search clients...', nothingFound: 'Nothing found',
    toastSaveError: 'Could not save', toastDeleted: 'Deleted: {name}', toastSaved: 'Saved', toastAdded: 'Added: {name}', toastImported: 'Imported: {n}', toastExported: 'Client list exported', toastExportFailed: 'Could not save the file', toastNotClients: 'This is not a client list. Your data is untouched',
    themeOlive: 'Olive (classic)', themeGraphite: 'Graphite', themeMidnight: 'Midnight', themePine: 'Pine', themeVintage: 'Vintage', themeWindows: 'Match Windows wallpaper'
  },
  pl: {
    appTitle: 'ClientTime: która godzina jest u Twoich klientów',
    minimize: 'Minimalizuj', maximize: 'Maksymalizuj', restore: 'Przywróć', close: 'Zamknij', closeEsc: 'Zamknij (Esc)', undo: 'Cofnij', cancel: 'Anuluj', save: 'Zapisz', edit: 'Edytuj', remove: 'Usuń',
    settings: 'Ustawienia', language: 'Język', themes: 'Motywy', glow: 'Poświata tła', exportJson: 'Eksport JSON', importJson: 'Import JSON', search: 'Szukaj (Ctrl+K)',
    newClient: 'Nowy klient', editClient: 'Edytuj klienta', addClient: 'Dodaj klienta', namePlaceholder: 'Nazwa klienta lub kanału', notePlaceholder: 'Notatka (puste pole pokaże miasto)', zonePlaceholder: 'Strefa czasowa: Nowy Jork, California, EST...', zoneNotFound: 'Nie znaleziono strefy czasowej', color: 'Kolor {color}',
    emptyTitle: 'Nie ma jeszcze klientów', emptyText: 'Kliknij „+”, aby dodać pierwszą strefę czasową.', yesterday: 'wczoraj', tomorrow: 'jutro', world: 'Świat',
    cardTitle: '{city} ({offset}) · Różnica: {diff}', hours: '{h} godz.', hoursMinutes: '{h} godz. {m} min',
    searchPlaceholder: 'Szukaj klienta...', nothingFound: 'Nic nie znaleziono',
    toastSaveError: 'Nie udało się zapisać', toastDeleted: 'Usunięto: {name}', toastSaved: 'Zapisano', toastAdded: 'Dodano: {name}', toastImported: 'Zaimportowano: {n}', toastExported: 'Lista klientów wyeksportowana', toastExportFailed: 'Nie udało się zapisać pliku', toastNotClients: 'To nie jest lista klientów. Twoje dane są nienaruszone',
    themeOlive: 'Oliwka (klasyczny)', themeGraphite: 'Grafit', themeMidnight: 'Północ', themePine: 'Sosna', themeVintage: 'Vintage', themeWindows: 'Pod tapetę Windows'
  },
  uk: {
    appTitle: 'ClientTime: котра година у твоїх клієнтів',
    minimize: 'Згорнути', maximize: 'Розгорнути', restore: 'Відновити', close: 'Закрити', closeEsc: 'Закрити (Esc)', undo: 'Повернути', cancel: 'Скасувати', save: 'Зберегти', edit: 'Редагувати', remove: 'Видалити',
    settings: 'Налаштування', language: 'Мова', themes: 'Теми', glow: 'Світіння фону', exportJson: 'Експорт JSON', importJson: 'Імпорт JSON', search: 'Пошук (Ctrl+K)',
    newClient: 'Новий клієнт', editClient: 'Редагувати', addClient: 'Додати клієнта', namePlaceholder: "Ім'я клієнта або каналу", notePlaceholder: 'Нотатка (порожньо: буде місто)', zonePlaceholder: 'Часовий пояс: Нью-Йорк, California, EST...', zoneNotFound: 'Часовий пояс не знайдено', color: 'Колір {color}',
    emptyTitle: 'Поки немає клієнтів', emptyText: 'Натисни «+», щоб додати перший часовий пояс.', yesterday: 'учора', tomorrow: 'завтра', world: 'Світ',
    cardTitle: '{city} ({offset}) · Різниця: {diff}', hours: '{h} год', hoursMinutes: '{h} год {m} хв',
    searchPlaceholder: 'Пошук клієнта...', nothingFound: 'Нічого не знайдено',
    toastSaveError: 'Не вдалося зберегти', toastDeleted: 'Видалено: {name}', toastSaved: 'Збережено', toastAdded: 'Додано: {name}', toastImported: 'Імпортовано: {n}', toastExported: 'Список експортовано', toastExportFailed: 'Не вдалося зберегти файл', toastNotClients: 'Це не список клієнтів. Твої дані не змінено',
    themeOlive: 'Олива (класика)', themeGraphite: 'Графіт', themeMidnight: 'Північ', themePine: 'Хвоя', themeVintage: 'Вінтаж', themeWindows: 'Під шпалери Windows'
  },
  ru: {
    appTitle: 'ClientTime — время клиентов',
    minimize: 'Свернуть', maximize: 'Развернуть', restore: 'Восстановить', close: 'Закрыть', closeEsc: 'Закрыть (Esc)', undo: 'Отменить', cancel: 'Отмена', save: 'Сохранить', edit: 'Редактировать', remove: 'Удалить',
    settings: 'Настройки', language: 'Язык', themes: 'Палитра тем', glow: 'Ambient-свечение', exportJson: 'Экспорт JSON', importJson: 'Импорт JSON', search: 'Поиск (Ctrl+K)',
    newClient: 'Новый клиент', editClient: 'Редактировать', addClient: 'Добавить клиента', namePlaceholder: 'Имя клиента или канала', notePlaceholder: 'Заметка (пусто — покажется город)', zonePlaceholder: 'Часовой пояс: Нью-Йорк, California, EST...', zoneNotFound: 'Часовой пояс не найден', color: 'Цвет {color}',
    emptyTitle: 'Пока нет клиентов', emptyText: 'Нажми «+», чтобы добавить первый часовой пояс.', yesterday: 'вчера', tomorrow: 'завтра', world: 'Мир',
    cardTitle: '{city} ({offset}) · Разница: {diff}', hours: '{h} ч', hoursMinutes: '{h}ч {m}м',
    searchPlaceholder: 'Поиск клиента...', nothingFound: 'Ничего не найдено',
    toastSaveError: 'Ошибка сохранения', toastDeleted: 'Удалено: {name}', toastSaved: 'Сохранено', toastAdded: 'Добавлен: {name}', toastImported: 'Импортировано: {n}', toastExported: 'Список экспортирован', toastExportFailed: 'Не удалось сохранить файл', toastNotClients: 'Это не список клиентов — данные не тронуты',
    themeOlive: 'Олива (классика)', themeGraphite: 'Графит', themeMidnight: 'Полночь', themePine: 'Хвоя', themeVintage: 'Винтаж', themeWindows: 'Под обои Windows'
  }
};
