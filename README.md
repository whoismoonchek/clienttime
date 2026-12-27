![ClientTime](docs/images/banner.png)

English | [Русский](README.ru.md)

**ClientTime is a small Windows app that shows what time it is for each of your clients.** It's for freelancers who work with people in different countries and don't want to wake them up.

<img src="docs/images/screenshot-en.png" width="586" alt="Six clients in ClientTime">

## What it does

- **A clock for every client.** Three in a row, new ones go below.
- **Your notes.** Write a note under the name or leave it empty to see the city.
- **Yesterday or tomorrow.** The card tells you when a client already has another date.
- **The difference with you.** Hover over a clock to see the city, UTC offset and how many hours apart you are.
- **Your order.** Drag the cards, pick a colour for each clock, undo a delete.
- **Six themes.** One of them takes its colours from your Windows wallpaper.

## Try it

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

- The interface is only in Russian for now.
- There's no sync. To move to another computer, use **Export** on the old one and **Import** on the new one.
- Import replaces the whole list. The previous one stays next to the data file as a copy.
- The shortcuts open the app from the folder you unpacked, so don't delete it.

## Who made this

I'm [whoismoonchek](https://github.com/whoismoonchek), a graphic designer. I built this with the help of AI, to see at a glance what time it is for my clients. My other projects are [DayFlow](https://github.com/whoismoonchek/dayflow) and [Design Radar](https://github.com/whoismoonchek/design-radar).

[MIT license](LICENSE)
