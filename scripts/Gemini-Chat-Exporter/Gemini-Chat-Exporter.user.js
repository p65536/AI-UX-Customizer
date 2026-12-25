// ==UserScript==
// @name         Gemini Chat Exporter
// @namespace    https://github.com/p65536
// @version      1.0.0
// @license      MIT
// @description  Save the currently open Gemini chat as a Markdown file
// @icon         data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 0 24 24' width='24px' fill='%235985E1'%3E%3Cpath d='M0 0h24v24H0V0z' fill='none'/%3E%3Cpath d='M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z'/%3E%3C/svg%3E
// @author       p65536
// @match        https://gemini.google.com/*
// @require      https://cdn.jsdelivr.net/npm/turndown@7.2.5/dist/turndown.js#sha256=f46330e27d6009ecc3b001237e735cf58293772d2a465436a61de6f536b59a81
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* global TurndownService */

(function () {
  'use strict';

  // --- Common Script Definitions ---
  // Commented-out constants are shared with the other scripts but not used here
  // const OWNERID = 'p65536';
  const APPID = 'gcexp';
  // const APPNAME = 'Gemini Chat Exporter';
  const LOG_PREFIX = `[${APPID.toUpperCase()}]`;

  /**
   * Selectors that depend on Gemini's page structure.
   * If the export breaks after a Gemini update, check these and `MATH_SOURCE_ATTRIBUTE` first.
   */
  const SELECTORS = {
    // Chat title
    sidebarTitle: 'a[data-test-id="conversation"].selected .conversation-title',
    topBarTitle: 'conversation-actions .conversation-title',

    // User messages
    userMessage: 'user-query',
    userContent: '.query-content',
    screenReaderLabel: '.cdk-visually-hidden',

    // Gemini responses
    modelMessage: 'model-response',
    modelContent: 'message-content',
    modelThoughts: 'model-thoughts',

    // Elements inside a response
    icon: 'mat-icon',
    codeBlock: '.code-block',
    codeBlockHeader: '.code-block-decoration',
    codeBlockLanguage: '.code-block-decoration span',
    mathBlock: '.math-block',
  };

  /** Attribute that holds the LaTeX source of rendered math. */
  const MATH_SOURCE_ATTRIBUTE = 'data-math';

  /**
   * HTML-to-Markdown converter for Gemini responses.
   * The rules added below cover Gemini-specific markup and syntax that Turndown does not support.
   * Added rules take precedence over the built-in ones, and the last added rule is checked first.
   */
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    hr: '---',
    // "_" is not parsed as emphasis when adjacent to CJK text
    emDelimiter: '*',
  });

  // Drop UI elements that are not part of the response.
  // Generated images may be wrapped in a button, so keep buttons that contain an image
  td.addRule('ui', {
    filter: (node) => node.matches(`style, script, ${SELECTORS.icon}, ${SELECTORS.codeBlockHeader}`) || (node.nodeName === 'BUTTON' && !node.querySelector('img')),
    replacement: () => '',
  });

  td.addRule('strikethrough', {
    filter: ['del', 's'],
    replacement: (content) => `~~${content}~~`,
  });

  // Line breaks inside cells become <br>, so any remaining newlines only separate rows
  td.addRule('table', {
    filter: 'table',
    replacement: (content) => `\n\n${content.trim().replace(/\n+/g, '\n')}\n\n`,
  });

  const alignments = { left: ':---', center: ':---:', right: '---:' };
  // Markdown tables require a header, so the first row is always used as one
  td.addRule('tableRow', {
    filter: 'tr',
    replacement: (content, node) => {
      if (node !== node.closest('table').rows[0]) return `\n${content}\n`;
      const borders = [...node.cells].map((cell) => alignments[cell.align] ?? '---');
      return `\n${content}\n| ${borders.join(' | ')} |\n`;
    },
  });

  // Raw "|" and newlines would break the table
  td.addRule('tableCell', {
    filter: ['th', 'td'],
    replacement: (content, node) =>
      (node.previousElementSibling ? ' ' : '| ') +
      content
        .trim()
        .replace(/\s*\n\s*/g, '<br>')
        .replace(/\|/g, '\\|') +
      ' |',
  });

  // The language name is outside <pre>, in the header of the enclosing code block.
  // The fence must be longer than any run of backticks in the code
  td.addRule('codeBlock', {
    filter: 'pre',
    replacement: (_, node) => {
      const code = node.textContent.replace(/\n$/, '');
      const label = node.closest(SELECTORS.codeBlock)?.querySelector(SELECTORS.codeBlockLanguage)?.textContent.trim().toLowerCase() ?? '';
      // Labels containing spaces (e.g. "Code snippet") are not language names
      const lang = /^\S+$/.test(label) ? label : '';
      const longestRun = Math.max(2, ...(code.match(/`+/g) ?? []).map((s) => s.length));
      const fence = '`'.repeat(longestRun + 1);
      return `\n\n${fence}${lang}\n${code}\n${fence}\n\n`;
    },
  });

  td.addRule('math', {
    filter: (node) => node.hasAttribute(MATH_SOURCE_ATTRIBUTE),
    replacement: (_, node) => {
      const tex = node.getAttribute(MATH_SOURCE_ATTRIBUTE).trim();
      return node.matches(SELECTORS.mathBlock) ? `\n\n$$\n${tex}\n$$\n\n` : `$${tex}$`;
    },
  });

  /**
   * Gets the chat title from the sidebar, the top bar, or the page title, in that order.
   * @returns {string} Title on a single line, or "chat" if none is found.
   */
  function getTitle() {
    const element = document.querySelector(SELECTORS.sidebarTitle) ?? document.querySelector(SELECTORS.topBarTitle);
    const title = element?.textContent.trim() || document.title.replace(/^Gemini - | - (Google )?Gemini$/g, '');
    return title.replace(/\s+/g, ' ').trim() || 'chat';
  }

  /**
   * Converts a user message to a Markdown section.
   * The prompt is quoted without escaping to keep any Markdown the user typed. Consecutive blank lines are collapsed into one.
   * @param {HTMLElement} item - Element matching `SELECTORS.userMessage`. Must be in the document because `innerText` depends on layout.
   * @returns {string}
   */
  function userToMarkdown(item) {
    const content = item.querySelector(SELECTORS.userContent);
    const query = content instanceof HTMLElement ? content : item;
    let text = query.innerText;
    // Remove screen reader labels (e.g. "You said")
    for (const label of query.querySelectorAll(SELECTORS.screenReaderLabel)) {
      if (label instanceof HTMLElement) text = text.replace(label.innerText, '');
    }
    text = text
      .trim()
      .replace(/^You said\s+/i, '')
      .replace(/\n{3,}/g, '\n\n');
    return `## User\n\n${text.replace(/^/gm, '> ')}`;
  }

  /**
   * Converts a Gemini response to a Markdown section, excluding the thinking process.
   * Failures are noted in the output instead of being skipped, so missing content is noticeable.
   * @param {HTMLElement} item - Element matching `SELECTORS.modelMessage`.
   * @returns {string}
   */
  function modelToMarkdown(item) {
    const body = [...item.querySelectorAll(SELECTORS.modelContent)]
      .filter((element) => element instanceof HTMLElement)
      .filter((element) => !element.closest(SELECTORS.modelThoughts))
      .map((element) => {
        try {
          return td.turndown(element);
        } catch (error) {
          console.error(`${LOG_PREFIX} Markdown conversion failed`, error);
          return `**[Markdown conversion failed; saved as plain text]**\n\n${element.innerText}`;
        }
      })
      .join('\n\n');
    return `## Gemini\n\n${body || '**[Could not retrieve the response content]**'}`;
  }

  /**
   * Downloads the current chat as `gemini_<title>_<local time>.md`.
   * Only messages already loaded in the page are included. Gemini loads older ones when scrolled up.
   */
  function save() {
    const items = [...document.querySelectorAll(`${SELECTORS.userMessage}, ${SELECTORS.modelMessage}`)].filter((item) => item instanceof HTMLElement);
    if (items.length === 0) {
      alert('No messages to save.');
      return;
    }

    const title = getTitle();
    const date = new Date().toLocaleString('sv-SE'); // YYYY-MM-DD HH:mm:ss
    const markdown = [
      `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\nurl: ${location.origin}${location.pathname}\n---`,
      `# ${title}`,
      ...items.map((item) => (item.matches(SELECTORS.userMessage) ? userToMarkdown(item) : modelToMarkdown(item))),
    ].join('\n\n');

    const safeTitle = [...title.replace(/[\\/:*?"<>|\p{Cc}]+/gu, '_')].slice(0, 70).join('');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([markdown + '\n'], { type: 'text/markdown' }));
    link.download = `gemini_${safeTitle}_${date.replace(' ', 'T').replaceAll(':', '-')}.md`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Save MD';
  button.title = 'Save the loaded messages as Markdown';
  Object.assign(button.style, {
    position: 'fixed',
    right: '20px',
    bottom: '20px',
    zIndex: '9999',
    padding: '8px 12px',
    border: 'none',
    borderRadius: '8px',
    background: '#1a73e8',
    color: '#fff',
    font: '14px system-ui, sans-serif',
    cursor: 'pointer',
  });
  button.addEventListener('click', save);
  document.body.append(button);
})();
