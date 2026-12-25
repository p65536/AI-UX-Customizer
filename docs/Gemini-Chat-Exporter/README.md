# Gemini Chat Exporter (GCEXP)

**For downloads and changelogs, please see the [main README](../../README.md)**

---

## Overview

`Gemini Chat Exporter` is a lightweight userscript that saves the Gemini chat you have open as a Markdown file.

It adds a single **Save MD** button to the page. There is nothing to configure.

**Note:** GCEXP supports Gemini only. For ChatGPT, I use and recommend [**ChatGPT Exporter**](https://github.com/pionxzh/chatgpt-exporter), an excellent userscript by pionxzh. I created GCEXP because it does not support Gemini.

---

## Key Features

- **One-Click Export**: Saves your prompts and Gemini's responses, in order, to one `.md` file.
- **Formatting Preserved**: Converts headings, lists, links, tables, strikethrough, and code blocks (with their language names) to Markdown.
- **Math Support**: Saves formulas as LaTeX source (`$...$` for inline math, `$$` blocks for display math).
- **Chat Details Included**: Records the chat title, the time of saving, and the chat URL at the top of the file.
- **Visible Failures**: If a response cannot be converted or read, the file says so at that position instead of silently leaving it out.
- **Local Processing**: The conversion runs in your browser. The script does not send your chats anywhere.

---

## Screenshots

### Save Button

![Save MD Button](./images/gcexp_button.webp)

**Note:** The theme and navigation controls in the screenshot belong to [**AI UX Customizer (AIUXC)**](../AI-UX-Customizer/README.md), a separate userscript that works seamlessly alongside GCEXP.

---

## How to Use

1. Install the userscript and open a chat in Gemini.
2. For a long chat, scroll up until the first message you want to save has loaded.
3. Click **Save MD** at the bottom right of the page.

> [!IMPORTANT]
> Only messages already loaded in the page are saved. Gemini loads older messages as you scroll up, so a long chat may be incomplete if you save it right after opening it.

---

## Output Format

The file is named `gemini_<chat title>_<date and time>.md`, for example `gemini_Trip planning_2026-01-31T09-30-00.md`. Characters that cannot be used in file names are replaced with `_`, and long titles are shortened.

```markdown
---
title: "Trip planning"
date: 2026-01-31 09:30:00
url: https://gemini.google.com/app/...
---

# Trip planning

## User

> Suggest a two-day itinerary for Kyoto.

## Gemini

Here is a two-day plan...
```

Your prompts are saved as quotes, without escaping, so any Markdown you typed is kept. Consecutive blank lines in a prompt are reduced to one.

---

## Notes & Limitations

- **Not Included:**
  - Gemini's thinking process.
  - The contents of images and files attached to your prompts.
- **Images in Responses:**
  - Images are saved as links, not embedded in the file. They may not be viewable outside Gemini.
- **Tables:**
  - Markdown tables require a header, so the first row is always used as one.
- **Site Updates:**
  - This script reads Gemini's page structure. If Gemini changes it, the export **may temporarily break** and require an update to the script.
- **External Library:**
  - HTML is converted with [Turndown](https://github.com/mixmark-io/turndown) (MIT License), which your userscript manager downloads from jsDelivr. The version is pinned, and a SHA-256 hash is specified so that supported managers can verify the file.

---

## Tested Environment

- This script is designed for **desktop browsers** and does not support mobile environments.
- This script is primarily developed and tested on **Firefox** with **Tampermonkey**.
- Testing on Chromium-based browsers is less extensive.

---

## License

MIT License

---

## Author

- [p65536](https://github.com/p65536)
