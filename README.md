# Bulk Replace

A small browser tool for replacing every occurrence of a selected piece of text at once, similar to _Select All Occurrences_ in VS Code. Built for cleaning up long logs, for example replacing a name or a password with a placeholder before sharing.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Features

- Select text in the editor and press **Ctrl + F2** or click **Save chosen text** to find all of its occurrences
- All matches are highlighted and counted
- Replace every occurrence with one click
- Runs entirely in your browser: the text is never sent anywhere

## Usage

1. 1. Open [Bulk Replace](https://kilocharlie96.github.io/bulk_replace/).
2. Paste your text into the editor.
3. Select the text you want to replace (for example a name).
4. Press **Ctrl + F2**, or click **Save chosen text**. All matches are highlighted and counted.
5. Type the new text into **Replace with**.
6. Click **Replace all**.

Leave the replacement field empty to simply delete all occurrences.

## Notes

- Matching is exact and case-sensitive. `John Doe`, `john doe` and `john.doe@example.com` are three different strings, so review the result for other variants before sharing.
- Leading and trailing whitespace in your selection is ignored.
- The tool does not store or transmit your data. Avoid adding analytics, external scripts or `localStorage` if you work with sensitive logs.

## Project structure

```
index.html   page layout
style.css    styles, including the highlight layer
script.js    selection, counting, highlighting and replacing
favicon.svg  browser tab icon
```

## How the highlighting works

A `<textarea>` cannot highlight part of its text, so the editor is made of two stacked layers: a transparent textarea on top and a `div` underneath with the same text, where matches are wrapped in `<mark>`. Both layers must share identical font, padding and wrapping.
