# Avdhesh Tools Extension

A small Manifest V3 browser extension with handy everyday tools.

## Features

- Copy the current page title + URL to the clipboard
- Toggle a simple dark mode on the current page
- Count the words on the current page

## Install (developer mode)

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select this folder (the one containing `manifest.json`).
5. Pin **Avdhesh Tools** from the extensions menu and click it to open the popup.

## Files

- `manifest.json` - extension manifest (Manifest V3)
- `background.js` - background service worker
- `content.js` - content script (dark mode + word count)
- `popup.html`, `popup.js`, `popup.css` - toolbar popup UI
- `rules.json` - declarativeNetRequest ruleset (currently empty)
- `Avdhesh-Tools-Extension.zip` - packaged copy of the extension
