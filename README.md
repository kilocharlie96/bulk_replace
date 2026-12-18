# Bulk Replace

A small browser tool for replacing every occurrence of a selected piece of text at once, similar to _Select All Occurrences_ in VS Code. Built for cleaning up long logs, for example replacing a name or a password with a placeholder before sharing.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Features

- Select text in the editor and press **Ctrl + F2** or click **Save chosen text** to find all of its occurrences
- All matches are highlighted and counted
- Replace every occurrence with one click
- Ignores stray spaces at the start and end of your selection (can be switched off)
- Runs entirely in your browser: the text is never sent anywhere

## Getting started

You don't need to install anything. Choose one of the two ways to open the tool.

### Option 1: Use it online

Open [Bulk Replace](https://kilocharlie96.github.io/bulk_replace/) in your browser. That's all.

### Option 2: Download it to your computer

Recommended if you work with passwords or personal data, because the tool then runs from your own computer. It also works without internet.

1. On this GitHub page, click the green **Code** button and choose **Download ZIP**.
2. Open your Downloads folder and unpack the ZIP file. On Windows, right-click it and choose **Extract All…**. On a Mac, double-click it.
3. Open that freshly created folder and double-click the file **index.html**. The tool opens in your web browser.

Keep all the files together in that folder, otherwise the page will look broken. Don't open `index.html` from inside the ZIP file; unpack it first. Nothing gets installed, so to remove the tool just delete the folder.

## How to replace text

1. Paste your text into the big text box.
2. Select the text you want to replace with your mouse (for example a name).
3. Press **Ctrl + F2**, or click **Save chosen text**. All matches are highlighted and counted.
4. Type the new text into **Replace with**.
5. Click **Replace all**.

Leave the **Replace with** field empty to simply delete all occurrences.

## Ignoring spaces at the start and end

When you select text with the mouse, it is easy to include a space before or after it by accident. By default the tool ignores spaces, tabs and line breaks at the start and end of your selection. For example, if you select `John Doe ` (with a space at the end), it still finds every `John Doe`.

Untick **Cut surrounding spaces** when the spaces matter, for example to replace a double space. The tool then searches for exactly what you selected, spaces included.

The setting is applied when you press **Ctrl + F2** or click **Save chosen text**. If you change it afterwards, select the text again.

## Notes

- Matching is exact and case-sensitive. `John Doe`, `john doe` and `john.doe@example.com` are three different strings, so review the result for other variants before sharing.
- The tool does not store or transmit your data. If you are a developer, avoid adding analytics, external scripts or `localStorage` if you work with sensitive logs.

## Project structure

```
index.html   page layout
style.css    styles, including the highlight layer
script.js    selection, counting, highlighting and replacing
favicon.svg  browser tab icon
```

## How the highlighting works

A `<textarea>` cannot highlight part of its text, so the editor is made of two stacked layers: a transparent textarea on top and a `div` underneath with the same text, where matches are wrapped in `<mark>`. Both layers must share identical font, padding and wrapping.
