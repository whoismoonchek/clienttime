![ClientTime](docs/images/banner.svg)

[English](README.md) | Русский

**ClientTime — маленькая программа для Windows, которая показывает, сколько времени сейчас у каждого клиента.** Для фрилансеров, которые работают с людьми из разных стран и не хотят никого разбудить.

<img src="docs/images/screenshot-ru.png" width="586" alt="Шесть клиентов в ClientTime">

## Что умеет

- **Часы для каждого клиента.** По три в ряд, новые добавляются вниз.
- **Твои заметки.** Напиши что-нибудь под именем или оставь пустым, тогда покажется город.
- **Вчера или завтра.** Карточка подскажет, если у клиента уже другая дата.
- **Разница с тобой.** Наведи на часы: увидишь город, смещение от UTC и разницу в часах.
- **Свой порядок.** Карточки можно перетаскивать, у каждых часов свой цвет, удаление можно отменить.
- **Шесть тем.** Одна из них берёт цвета с твоих обоев Windows.
- **Четыре языка.** Английский, польский, украинский и русский. Программа открывается на языке твоей Windows, а сменить его можно кнопкой с глобусом в меню шестерёнки.

## Как начать

Нужны Windows и [Node.js](https://nodejs.org).

1. Нажми на этой странице **Code → Download ZIP** и распакуй архив в папку, которую не удалишь.
2. Запусти `Install_ClientTime.bat`. Он соберёт программу и сделает ярлыки на рабочем столе и в меню «Пуск». В первый раз это займёт несколько минут.
3. Открой ClientTime через ярлык и нажми **+**, чтобы добавить первого клиента.

Windows может предупредить, что файл скачан из интернета. Он короткий: можно открыть его в Блокноте и посмотреть, что он делает, до запуска.

## Горячие клавиши

| Клавиша | Что делает |
|---|---|
| `N` или `+` | Новый клиент |
| `Ctrl+K` | Поиск |
| `Esc` | Закрыть |

Двойной клик по карточке открывает её для правки.

## Приватность

Клиенты лежат в одном файле на твоём компьютере: `%APPDATA%\ClientTime\data.json`. Программа никуда их не отправляет.

## Что стоит знать

- Синхронизации нет. Чтобы переехать на другой компьютер, сделай **Экспорт** на старом и **Импорт** на новом.
- Импорт заменяет весь список. Прежний остаётся копией рядом с файлом данных.
- Ярлыки открывают программу из распакованной папки, поэтому не удаляй её.

## Кто это сделал

Я [whoismoonchek](https://github.com/whoismoonchek), графический дизайнер. Сделал эту программу с помощью ИИ, чтобы сразу видеть, сколько времени у моих клиентов.

## Семья Design Radar

Небольшие бесплатные инструменты для дизайнеров от одного автора. Все вместе они живут в [Design Radar](https://github.com/whoismoonchek/design-radar/blob/main/README.ru.md).

| | Проект | Что делает |
|---|---|---|
| <img src="https://raw.githubusercontent.com/whoismoonchek/design-radar/main/brand/icons/design-jobs-radar.png" width="40" alt=""> | **[Design Jobs Radar](https://github.com/whoismoonchek/design-jobs-radar/blob/main/README.ru.md)** | Telegram-бот: ищет свежие вакансии графического дизайнера в Польше и сравнивает их с твоими навыками |
| <img src="https://raw.githubusercontent.com/whoismoonchek/design-radar/main/brand/icons/design-trends-radar.png" width="40" alt=""> | **[Design Trends Radar](https://github.com/whoismoonchek/design-trends-radar/blob/main/README.ru.md)** | Telegram-бот: собирает главное за неделю в дизайне |
| <img src="https://raw.githubusercontent.com/whoismoonchek/design-radar/main/brand/icons/clienttime.png" width="40" alt=""> | **[ClientTime](https://github.com/whoismoonchek/clienttime/blob/main/README.ru.md)** | Программа для Windows: показывает, сколько времени у каждого клиента |
| <img src="https://raw.githubusercontent.com/whoismoonchek/design-radar/main/brand/icons/dayflow.png" width="40" alt=""> | **[DayFlow](https://github.com/whoismoonchek/dayflow/blob/main/README.ru.md)** | Программа для Windows: спокойный календарь для дел на каждый день |
| <img src="https://raw.githubusercontent.com/whoismoonchek/design-radar/main/brand/icons/chat-folders-for-gemini.png" width="40" alt=""> | **[Chat Folders for Gemini](https://github.com/whoismoonchek/chat-folders-for-gemini/blob/main/README.ru.md)** | Расширение для Firefox: папки для чатов Gemini |

[Лицензия MIT](LICENSE)
