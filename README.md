# AI UX Customizer (A Suite of UI Enhancement Scripts)

![license](https://img.shields.io/badge/license-MIT-green)
![userscript](https://img.shields.io/badge/userscript-Tampermonkey-blueviolet)
![topic](https://img.shields.io/badge/topic-customization-ff69b4)
![topic](https://img.shields.io/badge/topic-ui_enhancement-9cf)

![platform](https://img.shields.io/badge/platform-ChatGPT-lightgrey)
![platform](https://img.shields.io/badge/platform-Gemini-lightgrey)

---

> [!NOTE]
> **ChatGPT UI compatibility**
>
> AI-UX-Customizer and Quick Text Buttons support the current ChatGPT UI.
>
> ChatGPT continues to update its interface, which may affect script compatibility without notice. Some UI issues may also originate from ChatGPT itself rather than these scripts.
>
> If you encounter an issue, please check whether it also occurs with the scripts disabled and report any script-specific problems.

---

## Table of Contents

- [About This Project](#about-this-project)
- [Recent Updates](#recent-updates)
- **[Scripts in This Project](#scripts-in-this-project)**
  - <img src="https://p65536.github.io/p65536/images/icons/aiuxc.svg" width="18" height="18" align="center"> [1. AI UX Customizer (AIUXC)](#1-ai-ux-customizer-aiuxc)
  - <img src="https://p65536.github.io/p65536/images/icons/qtb.svg" width="18" height="18" align="center"> [2. Quick Text Buttons (QTB)](#2-quick-text-buttons-qtb)
  - <img src="https://p65536.github.io/p65536/images/icons/gdms.svg" width="18" height="18" align="center"> [3. Gemini Default Model Setter (GDMS)](#3-gemini-default-model-setter-gdms)
  - <img src="https://p65536.github.io/p65536/images/icons/gcexp.svg" width="18" height="18" align="center"> [4. Gemini Chat Exporter (GCEXP)](#4-gemini-chat-exporter-gcexp)
- [Installation](#installation)
- [Updating](#updating)
- [Tested Environment](#tested-environment)

---

## About This Project

**`AI UX Customizer`** is a project that provides a suite of userscripts to enhance the user experience of various AI chat services.
It integrates powerful theme and navigation features into a single codebase, allowing you to share settings across platforms.

---

## Recent Updates

### 2026-12-25
- **[New script]** Added `Gemini Chat Exporter` (GCEXP) (1.0.0)
- Updated `Gemini Default Model Setter` (1.6.5 -> 1.6.6)

### 2026-12-22
- Suspended maintenance of `ChatGPT Work Pet Scaler` (CWPS). [Details](./docs/ChatGPT-Work-Pet-Scaler/README.md)

### 2026-12-18
- Updated `AI UX Customizer` (1.6.23 -> 1.6.24)

---

## Scripts in This Project

### 1. AI UX Customizer (AIUXC)

A userscript that adds powerful **theming**, **UI customization**, and **advanced navigation** features to AI chat UIs.

| Platform | GitHub | Greasy Fork | Version | Last Updated | Changelog |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ChatGPT**<br>**Gemini** | [![Download](https://img.shields.io/badge/Download-blue?style=flat-square&logo=download)](https://raw.githubusercontent.com/p65536/AI-UX-Customizer/main/scripts/AI-UX-Customizer/AI-UX-Customizer.user.js) | [![Greasy Fork](https://img.shields.io/badge/Install-green?style=flat-square&logo=greasyfork)](https://greasyfork.org/en/scripts/570496-ai-ux-customizer) | 1.6.24 | 2026-12-18 | [View](./docs/AI-UX-Customizer/CHANGELOG_AIUXC.md) |

**[View Detailed Features & Manual for AI UX Customizer](./docs/AI-UX-Customizer/README.md)**

![AI UX Customizer Showcase Image](./docs/AI-UX-Customizer/images/ux-customizer_showcase.webp)
![Advanced Navigation](./docs/AI-UX-Customizer/images/navigation.webp)

**Note:** The pencil icon in the input area belongs to [**Quick Text Buttons (QTB)**](https://github.com/p65536/AI-UX-Customizer/blob/main/docs/Quick-Text-Buttons/README.md), a separate userscript. It allows you to insert predefined text or prompts with a single click. Using QTB alongside AIUXC provides a highly efficient chat experience.

---

### 2. Quick Text Buttons (QTB)

Adds customizable text buttons to paste frequently used prompts into [ChatGPT/Gemini] inputs. Efficiently manage your snippets and templates by category and profile.

| Platform | GitHub | Greasy Fork | Version | Last Updated | Changelog |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ChatGPT**<br>**Gemini** | [![Download](https://img.shields.io/badge/Download-blue?style=flat-square&logo=download)](https://raw.githubusercontent.com/p65536/AI-UX-Customizer/main/scripts/Quick-Text-Buttons/Quick-Text-Buttons.user.js) | [![Greasy Fork](https://img.shields.io/badge/Install-green?style=flat-square&logo=greasyfork)](https://greasyfork.org/en/scripts/544699-quick-text-buttons) | 4.0.0 | 2026-12-06 | [View](./docs/Quick-Text-Buttons/CHANGELOG_QTBUX.md) |

**[View Detailed Features & Manual for Quick Text Buttons](./docs/Quick-Text-Buttons/README.md)**

![Quick Text Buttons Showcase Image](./docs/Quick-Text-Buttons/images/qtb_open_textlist.webp) 

---

### 3. Gemini Default Model Setter (GDMS)

Automatically selects your preferred Gemini model (e.g., "Flash" or "Pro") and thinking level (Low, Medium, or High) when loading a chat or navigating between conversations. Both settings can be configured independently using Regular Expressions. Manual changes are respected during a chat, with optional automatic re-checking when returning to the Gemini tab.

**Compatibility Note:** Tested with Gemini Free and Pro accounts only. Other subscription tiers, including Ultra, are untested and compatibility is not guaranteed.

| Platform | GitHub | Greasy Fork | Version | Last Updated | Changelog |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini** | [![Download](https://img.shields.io/badge/Download-blue?style=flat-square&logo=download)](https://raw.githubusercontent.com/p65536/AI-UX-Customizer/main/scripts/Gemini-Default-Model-Setter/Gemini-Default-Model-Setter.user.js) | [![Greasy Fork](https://img.shields.io/badge/Install-green?style=flat-square&logo=greasyfork)](https://greasyfork.org/en/scripts/578088-gemini-default-model-setter) | 1.6.6 | 2026-12-25 | [View](./docs/Gemini-Default-Model-Setter/CHANGELOG_GDMS.md) |

**[View Detailed Features & Manual for Gemini Default Model Setter](./docs/Gemini-Default-Model-Setter/README.md)**

![Extension Menu](./docs/Gemini-Default-Model-Setter/images/menu.png)  
![Settings Modal](./docs/Gemini-Default-Model-Setter/images/settings.png)  

---

### 4. Gemini Chat Exporter (GCEXP)

Saves the Gemini chat you have open as a Markdown file with a single click. Tables, code blocks, and math formulas are preserved.

**Note:** Only messages already loaded in the page are saved. For long chats, scroll up to load older messages first.

| Platform | GitHub | Greasy Fork | Version | Last Updated | Changelog |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini** | [![Download](https://img.shields.io/badge/Download-blue?style=flat-square&logo=download)](https://raw.githubusercontent.com/p65536/AI-UX-Customizer/main/scripts/Gemini-Chat-Exporter/Gemini-Chat-Exporter.user.js) | [![Greasy Fork](https://img.shields.io/badge/Install-green?style=flat-square&logo=greasyfork)](https://greasyfork.org/en/scripts/612882-gemini-chat-exporter) | 1.0.0 | 2026-12-25 | [View](./docs/Gemini-Chat-Exporter/CHANGELOG_GCEXP.md) |

**[View Detailed Features & Manual for Gemini Chat Exporter](./docs/Gemini-Chat-Exporter/README.md)**

![Save MD Button](./docs/Gemini-Chat-Exporter/images/gcexp_button.webp)

**Note:** The theme and navigation controls in the screenshot belong to [**AI UX Customizer (AIUXC)**](./docs/AI-UX-Customizer/README.md), a separate userscript that works seamlessly alongside GCEXP.

---

## Installation

1.  Please install [Tampermonkey](https://www.tampermonkey.net/) or any userscript management tool in your browser.
2.  Click the "Download" or "Install" link for the script you wish to use. The Greasy Fork version is recommended if you want automatic updates.

## Updating

1.  As a precaution, **export your settings**.
2.  Open the script to be updated in the Tampermonkey dashboard and **replace the entire content** with the latest version, then save. (The Greasy Fork version updates automatically).

## Tested Environment

- These scripts are primarily developed and tested on **Firefox** with **Tampermonkey**.
- It is also confirmed to work on Chromium-based browsers, but testing on these platforms is less extensive.
- These scripts are primarily developed for **desktop browsers** and are not intended for mobile use. However, mobile-specific issues may occasionally be addressed when they can be reproduced and tested using browser DevTools' mobile emulation. Compatibility with actual mobile browsers is not guaranteed.

---

## License

MIT License

## Author

- [p65536](https://github.com/p65536)
