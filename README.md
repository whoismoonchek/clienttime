![clienttime](docs/images/banner.webp)

English | [Русский](README.ru.md)

**clienttime is a small Windows app that shows what time it is for each of your clients.** It's for freelancers who work with people in different countries and don't want to wake them up.

<img src="docs/images/screenshot-en.png" width="586" alt="Six clients in clienttime">

## What it does

- **A clock for every client.** Three in a row, new ones go below.
- **Your notes.** Write a note under the name or leave it empty to see the city.
- **Yesterday or tomorrow.** The card tells you when a client already has another date.
- **The difference with you.** Hover over a clock to see the city, UTC offset and how many hours apart you are.
- **Your order.** Drag the cards, pick a color for each clock, undo a delete.
- **Six themes.** One of them takes its colors from your Windows wallpaper.
- **Four languages.** English, Polish, Ukrainian and Russian. The app opens in your Windows language, and the globe button in the gear menu changes it.

## How to start

You need Windows and [Node.js](https://nodejs.org).

1. Press **Code → Download ZIP** on this page and unpack it to a folder you won't delete.
2. Run `Install_ClientTime.bat`. It builds the app and makes shortcuts on the Desktop and in the Start menu. The first time takes a few minutes.
3. Open ClientTime from the shortcut and press **+** to add your first client.

Windows may warn you about a file from the internet. The file is short, so you can open it in Notepad and see what it does before you run it.

## Shortcuts

| Key | What it does |
|---|---|
| `N` or `+` | New client |
| `Ctrl+K` | Search |
| `Esc` | Close |

Double-click a card to edit it.

## Privacy

Your clients are saved in one file on your computer: `%APPDATA%\ClientTime\data.json`. The app doesn't send them anywhere.

## Good to know

- There's no sync. To move to another computer, use **Export** on the old one and **Import** on the new one.
- Import replaces the whole list. The previous one stays next to the data file as a copy.
- The shortcuts open the app from the folder you unpacked, so don't delete it.

## Who made this

I'm [whoismoonchek](https://github.com/whoismoonchek), a graphic designer. I built this app with the help of AI, to see at a glance what time it is for my clients.

## More of my tools

Small free tools for designers. You can find all of them on [my profile](https://github.com/whoismoonchek).

| | Project | What it does |
|---|---|---|
| <img src="https://raw.githubusercontent.com/whoismoonchek/whoismoonchek/main/assets/icons/design-jobs-radar.png" width="40" alt=""> | **[design-jobs-radar](https://github.com/whoismoonchek/design-jobs-radar)** | Telegram bot: finds fresh graphic design jobs in Poland and compares them with your skills |
| <img src="https://raw.githubusercontent.com/whoismoonchek/whoismoonchek/main/assets/icons/design-trends-radar.png" width="40" alt=""> | **[design-trends-radar](https://github.com/whoismoonchek/design-trends-radar)** | Telegram bot: sums up the design week |
| <img src="https://raw.githubusercontent.com/whoismoonchek/whoismoonchek/main/assets/icons/design-channel-finder.png" width="40" alt=""> | **[design-channel-finder](https://github.com/whoismoonchek/design-channel-finder)** | Windows app: finds YouTube channels that may need a designer, with their work email |
| <img src="https://raw.githubusercontent.com/whoismoonchek/whoismoonchek/main/assets/icons/clienttime.png" width="40" alt=""> | **[clienttime](https://github.com/whoismoonchek/clienttime)** | Windows app: shows what time it is for each of your clients |
| <img src="https://raw.githubusercontent.com/whoismoonchek/whoismoonchek/main/assets/icons/chat-folders-for-gemini.png" width="40" alt=""> | **[chat-folders-for-gemini](https://github.com/whoismoonchek/chat-folders-for-gemini)** | Firefox extension: folders for your Gemini chats |

[MIT license](LICENSE)
