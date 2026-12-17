# Changelog

### **[IMPORTANT] Compatibility**
Due to updates to the internal monitoring and coordination mechanisms, strict version matching is required when using this script together with my other scripts:
- AI UX Customizer (AIUXC): v1.4.3+
- Quick Text Buttons (QTB): v3.3.3+
- Gemini Default Model Setter (GDMS): v1.2.3+

## [1.6.24] - 2026-12-18
- **Fixes**
  - [ChatGPT] Restored custom theme background visibility around the composer after a ChatGPT UI change brought back the fixed background and gradient at the bottom of the chat.

## [1.6.23] - 2026-12-04
- **Fixes**
  - [ChatGPT] Fixed an issue where the settings button in the composer could disappear and fail to reappear after sending the first message in a new chat following recent changes to ChatGPT's UI behavior.

## [1.6.22] - 2026-12-04
- **Fixes**
  - [ChatGPT] Restored native message action controls (copy, read aloud, share, etc.) and other UI elements that were unintentionally hidden by an overly broad disclaimer selector.

## [1.6.21] - 2026-12-01
- **Fixes**
  - [ChatGPT] Restored custom theme background visibility around the composer after a recent UI change altered the thread-footer structure.

## [1.6.20] - 2026-11-21
- **Fixes**
  - [ChatGPT] Fixed the scroll position jumping back to the bottom when moving toward the top with First, the Jump List, or Previous right after opening an existing chat in the new UI.

## [1.6.19] - 2026-11-20
- **Fixes**
  - [ChatGPT] Fixed the header gradient in the new UI covering custom theme backgrounds.

## [1.6.18] - 2026-11-20
- **Fixes**
  - [ChatGPT] Fixed navigation console positioning in Header mode after recent UI changes, including SPA navigation between chats.

## [1.6.17] - 2026-11-17
- **Fixes**
  - [ChatGPT] Fixed previous/next navigation getting stuck inside combined text bubbles in image-free turns, including after interrupted jumps to unmounted messages.
  - [ChatGPT] Added number ranges such as `#20–21` to combined text bubbles without renumbering individual messages or changing message counts and Jump List entries.
  - [ChatGPT] Fixed Jump List and number-based jumps to select and highlight the containing bubble of a combined text message. Selection highlights are also cleared when switching chats or disabling the navigation console.

## [1.6.16] - 2026-11-16
- **Fixes**
  - [ChatGPT] Fixed message numbering and navigation in legacy image chats displayed in the new UI by matching the image-first, combined-text order shown on screen.
  - [ChatGPT] Kept combined message text searchable in the Jump List while preventing stale or duplicated text after response updates.
  - [ChatGPT] Restored selection highlights for combined assistant text.

## [1.6.15] - 2026-11-16
- **Fixes**
  - [ChatGPT] Fixed navigation getting stuck on expanded long messages when using in-message navigation buttons or the navigation console.
  - [ChatGPT] Prevented competing scroll operations when switching between in-message navigation buttons and the navigation console.

## [1.6.14] - 2026-11-16
- **Fixes**
  - [ChatGPT] Fixed gaps in message numbering caused by thinking preambles being counted as normal messages.
  - [ChatGPT] Excluded thinking preambles from Jump List entries, search, and previous/next navigation targets.

## [1.6.13] - 2026-11-13
- **Fixes**
  - [ChatGPT] Restored custom theme background visibility around the composer after a recent UI change introduced new footer overlays.

## [1.6.12] - 2026-11-05
- **Fixes**
  - Prevented theme editor errors when expected controls are missing or invalid.
  - Added safeguards to skip message feature insertion when its target container is invalid.
- **Maintenance**
  - Internal code cleanup.

## [1.6.11] - 2026-10-21
- **Fixes**
  - [ChatGPT] Fixed an opaque background appearing around composer footer controls in existing chats after a recent UI change.
  - [ChatGPT] Restored consistent custom input background appearance between new and existing chats.

## [1.6.10] - 2026-09-30
- **Fixes & Improvements**
  - [ChatGPT] Restored automatic hiding of standing images while the resizable right sidebar is open.
  - [ChatGPT] Fixed right sidebar detection when hidden SPA-retained panel DOM remains mounted.
  - [ChatGPT] Standing images now remain hidden regardless of the right sidebar width.
  - [Internal] Updated shared panel observation to prefer currently rendered elements; verified existing Gemini behavior remains unchanged.

## [1.6.9] - 2026-09-30
- **Fixes & Improvements**
  - [ChatGPT] Restored custom theme background visibility around the composer after the new UI added a solid thread-footer surface.
  - [ChatGPT] Preserved the existing thread-footer gradient transparency while also suppressing the new solid background layer.
  - [Internal] Added dated comments to clarify the ChatGPT UI background overrides currently maintained by AIUXC.

## [1.6.8] - 2026-09-29
- **Fixes & Improvements**
  - [ChatGPT] Restored AIUXC functionality after SPA navigation when hidden DOM from previous routes remains mounted.
  - [ChatGPT] Restored settings button placement, message processing, Fixed Navigation positioning, and standing image layout when switching chats.
  - [ChatGPT] Restored Jump List navigation and Auto-scroll after switching chats without reloading the page.
  - [ChatGPT] Prevented hidden previous-route content from affecting current chat processing, navigation, and new-chat detection.
  - [Internal] Added rendered-element selection for route-dependent DOM targets and scoped message scanning to the active route.
  - [Internal] Aligned shared and Gemini new-chat detection with the same rendered-element criteria.

## [1.6.7] - 2026-09-28
- **Fixes**
  - [ChatGPT] Restored native code block headers, line-wrap controls, and copy buttons that could be hidden by disclaimer suppression.
  - [ChatGPT] Refined new UI disclaimer targeting while preserving its existing hidden state.

## [1.6.6] - 2026-09-28
- **Fixes & Improvements**
  - [ChatGPT] Restored the AIUXC settings button in Work mode chats after the composer is rebuilt.
  - [ChatGPT] Fixed Input Top navigation console positioning in Work mode.
  - [ChatGPT] Improved settings button placement robustness against composer UI class changes.

## [1.6.5] - 2026-09-28
- **Fixes**
  - [ChatGPT] Updated the new UI disclaimer selector to match ChatGPT's current DOM structure.

## [1.6.4] - 2026-09-27
- **Fixes**
  - [ChatGPT] Restored native keyboard scrolling after Jump List navigation in the legacy UI.
  - [ChatGPT] Reused the shared conversation scroll container selector to support both current and legacy UI layouts.

## [1.6.3] - 2026-09-27
- **Improvements**
  - [Navigation] Restored native keyboard scrolling after selecting a message from the Jump List on ChatGPT and Gemini.
  - [Navigation] Supports both mouse and keyboard selection while preserving existing navigation console button focus behavior.

## [1.6.2] - 2026-09-27
- **Improvements**
  - [ChatGPT] Added a convenience workaround for a current ChatGPT new UI behavior that prevents keyboard scrolling after clicking non-interactive areas of the conversation thread.
  - [ChatGPT] Native keyboard scrolling is restored without interfering with links, buttons, inputs, or other interactive elements.
  - [ChatGPT] The workaround only activates while the affected focus state is detected and is intended to become unnecessary once ChatGPT handles this behavior natively.

## [1.6.1] - 2026-09-27
- **Fixes**
  - [ChatGPT] Restored hiding of the bottom disclaimer after recent new UI changes.

## [1.6.0] - 2026-09-26
- [ChatGPT] Added support for the new ChatGPT UI while retaining compatibility with the legacy UI.

## [1.5.9] - 2026-09-21
- **Fixes**
  - [ChatGPT] Fixed an opaque sticky composer overlay appearing when scrolling project chat lists, allowing custom theme backgrounds to remain visible.
  - [ChatGPT] Preserved transparent page headers across Chat and Work views.
- **Performance & Maintenance**
  - [ChatGPT] Simplified background and fade overrides to target only the current elements and pseudo-elements responsible for visual overlays.
  - [Internal] Removed obsolete project-page DOM observation and class injection previously used for project header fade handling.
  - [Internal] Removed legacy ChatGPT background, border, shadow, and fade overrides that are no longer required by the current UI.
  - [Internal] Simplified the thread-bottom container selector to the stable `#thread-bottom-container` ID.

## [1.5.8] - 2026-09-21
- **Fixes & Improvements**
  - [Theme] Avatar images are now stored at a fixed maximum resolution of 384px instead of being resized to the current icon display size, preserving image quality when the icon size is increased later.
  - [Theme] Increased image processing limits for high-resolution displays:
    - Background images are now constrained to a maximum 3840×2160 bounding area.
    - Standing images now support heights up to 2160px.
    - Images already within the configured limits retain their original dimensions.
  - **Note: Existing locally stored images are not automatically reprocessed. Reselect the original file to take advantage of the new higher-resolution limits.**
- **Performance & Maintenance**
  - [Internal] Refactored image conversion to share resize calculations and Blob-to-Data-URL conversion between modern and legacy processing paths.
  - [Internal] Replaced synchronous legacy `canvas.toDataURL()` encoding with asynchronous `canvas.toBlob()` processing to reduce main-thread blocking for large images.

## [1.5.7] - 2026-09-19
- **Fixes**
  - **[Gemini]** Fixed code blocks not expanding with a custom **Chat content max width**.
    - Code block containers now follow the configured chat width instead of remaining constrained to Gemini's fixed reading width.
    - The override is limited to actual code block response elements and preserves Gemini's native internal spacing.
    - Gemini's default layout remains unchanged when **Chat content max width** is set to Auto.

## [1.5.6] - 2026-09-18
- **Fixes**
  - [Gemini] Restored assistant content width tracking when a custom **Chat content max width** is configured.
    - Assistant Markdown content now expands with the configured chat width instead of remaining constrained to Gemini's fixed reading width.
    - Tables now expand with the configured chat width by removing Gemini's fixed inline content padding.
    - Gemini's native reading width is preserved when **Chat content max width** is set to Auto.
    - Follow-up prompts and message action controls retain their native Gemini layout.
  - [Gemini] Updated Gemini's main answer content selector to match the current `structured-content-container` DOM structure, restoring the intended scoped text extraction path for Jump List entries.
- **Maintenance**
  - [Internal] Preserved the original regex parse error as `cause` on rethrow for better debugging.
  - [Internal] Removed unused variable initializers to comply with the latest ESLint rules. These maintenance changes do not affect runtime behavior.

## [1.5.5] - 2026-09-07
- **Fixes**
  - [Gemini] Fixed an issue where avatar icons and names failed to display on historical messages due to Gemini UI changes.

## [1.5.4] - 2026-08-28
- **Fixes**
  - [ChatGPT] Fixed an issue where the native scroll-to-bottom button was no longer hidden due to ChatGPT UI changes.

## [1.5.3] - 2026-08-21
- **ChatGPT UI Update Compatibility**
  - Adapted to ChatGPT's new upward infinite scroll (stepwise pagination) and message virtualization.
- **New Features**
  - [ChatGPT] Added full history auto-scrolling to automatically load older messages in long paginated conversations.
  - [ChatGPT] Added proactive conversation sync on page load to ensure complete jump list indexing.
- **Important Changes & Improvements**
  - [Navigation] In long chats, jumping to older unmounted messages now requires loading the full conversation history first via AutoScroll (removed unstable automated retry scrolling).
  - [Navigation] Improved scroll responsiveness by immediately canceling automated adjustments upon manual user scroll.
  - [UI] Enhanced notification banners and tooltips with multi-line layout support and history loading guidance.
- **Fixes**
  - [Stability] Added circular reference guards to prevent potential page freezes during conversation tree parsing.

## [1.5.2] - 2026-08-18
- **Fixes & Improvements**
  - [Gemini] Fixed an issue where markdown tables in assistant responses were constrained to a narrow/fixed width, allowing them to expand and utilize the full width of the chat container.

## [1.5.1] - 2026-08-08
- **Bug Fixes**
  - [ChatGPT] Fixed an issue where clicking anywhere inside the prompt input box inadvertently triggered the settings menu due to recent UI updates on ChatGPT.

## [1.5.0] - 2026-07-17
- **Core Changes**
  - Changed routing to use a whitelist of chat-related pages, improving stability when supported sites frequently change their structure.
  - [ChatGPT] Adapted styling to recent ChatGPT UI modifications, restoring visibility of custom backgrounds by neutralizing the new bottom gradient overlay.
  - [ChatGPT] Hid the bottom disclaimer text to resolve overlapping visual noise with the Nav Console.

## [1.4.12] - 2026-07-12
- **Core Changes**
  - [ChatGPT] Fixed background image positioning and scrolling bugs in ChatGPT's new "Work" mode.

## [1.4.11] - 2026-06-30
- **Core Changes**
  - [Icon] Embedded the script icon as an inline Data URI to guarantee asset rendering and eliminate external network dependencies.

## [1.4.10] - 2026-06-08
- **Core Changes**
  - [Gemini] Fixed a bug where the automatic history scrolling feature would stop after loading the first batch of messages.

## [1.4.9] - 2026-05-31
- **Core Changes**
  - [ChatGPT] Fixed an issue where message history and counters did not function properly (frozen at 1/1) on shared chat pages.
  - [ChatGPT] Enabled full message counter tracking for shared chat links by introducing an automatic background data synchronization mechanism.
  - [ChatGPT] Hardened connection resilience to prevent unnecessary background network requests when encountering communication errors or broken links.
  - [ChatGPT] Optimized internal page processing on static shared pages to improve overall stability.
  - [ChatGPT] Cleaned up obsolete internal API endpoints and refactored background sync URL generation to dynamically resolve paths, eliminating magic strings.

## [1.4.8] - 2026-05-31
- **Core Changes**
  - [Internal] Removed the unused code.

## [1.4.7] - 2026-05-30
- **Core Changes**
  - [Sentinel] Fixed a potential memory leak by ensuring normalized selector cache is cleared when removing the last listener for a selector.

## [1.4.6] - 2026-05-30
- **Core Changes**
  - [EventBus] Enhanced event dispatch stability in debug mode when subscribers unsubscribe themselves dynamically.

## [1.4.5] - 2026-05-26
- **Core Changes**
  - [Refactor] Standardized page-specific resource tracking using the automated lifecycle manager to improve script stability during chat navigation.
  - [Refactor] Eliminated redundant manual cleanup procedures inside the DOM observer sub-system.

## [1.4.4] - 2026-05-26
- **Core Changes**
  - [Platform] Fixed a bug where the navigation console and UI customizer components were hidden in ChatGPT and Gemini temporary chats.
  - [Platform] Enhanced chat state detection by checking for active message elements in the DOM alongside URL path analysis.

## [1.4.3] - 2026-05-26
- **Core Changes**
  - [Navigation] Upgraded the page navigation monitor to support co-existing scripts, preventing event interference on shared pages.
  - [Navigation] Improved stability and performance during rapid page transitions by ensuring obsolete background tasks are immediately cancelled.

## [1.4.2] - 2026-05-25
- **Core Changes**
  - [Sentinel] Enhanced internal handling to ensure continuous and reliable node detection even on websites with unique or complex page update processes.
  - [Sentinel] Optimized background event handling while the monitor is suspended, reducing the overall performance impact on the browser.

## [1.4.1] - 2026-05-24
- **Fixed & Optimized**
  - [LifecycleManager] Disabled URL hash tracking (`trackHash: false`) to prevent redundant app re-initialization cycles triggered by intra-page modal interactions (e.g., `#settings`).
  - [LifecycleManager] Adapted to the updated `NavigationMonitor` API by utilizing the functional unsubscription token returned by `on()` for reliable lifecycle resource management.

## [1.4.0] - 2026-05-24
- **Core Changes**
  - [NavigationMonitor] Stabilized concurrent execution of multiple scripts under the same owner ID, eliminating missed page navigation triggers.
  - [NavigationMonitor] Added full support for single-page applications utilizing hash-based (`#`) routing pipelines.
  - [Sentinel] Enhanced multi-script safety to prevent layout and style conflicts when multiple instances run simultaneously on the same page.
  - [Sentinel] Implemented safe frame synchronization and polling limits to eliminate browser freeze risks during delayed loading.
  - [Sentinel] Introduced a lazy recovery mechanism to robustly handle initialization timeouts caused by external long tasks without disrupting multi-script environments.

## [1.3.3] - 2026-05-21
- **Bug Fixes**
  - **[ChatGPT]** Resolved intermittent connection drops and "streaming interrupted" errors that occurred during long assistant generations or complex thinking model responses by pausing background data processing.
- **Core Changes**
  - Enhanced communication layer stability by syncing the network interceptor with the main interface's live streaming detection state.

## [1.3.2] - 2026-05-20
- **Compatibility**
  - Added a fallback for older browsers that lack Temporal API support. While this project officially targets modern browser environments, this accommodation ensures users on legacy setups can still save settings and properly use the UI.

## [1.3.1] - 2026-05-20
- **Style Improvements**
  - **[ChatGPT]** Fixed an issue where the central introduction area on custom GPT pages blocked the custom theme background.

## [1.3.0] - 2026-05-19
- **Improvements & Style Changes**
  - Improved the reliability of message completion detection across platforms using a new hybrid detection strategy.
  - Enhanced internal timers to be resilient against system clock changes, ensuring stable UI animations and auto-scrolling.
  - Optimized memory usage and overall performance by deduplicating internal assets and streamlining DOM generation.
  - Migrated application icon URL to jsDelivr CDN for better availability.
- **Bug Fixes**
  - **[Gemini]** Fixed an unintended transparency issue in the input area that caused the window background to bleed through.
  - **[Gemini]** Fixed a bug where pressing the `ESC` key failed to cancel the auto-scroll process.
  - **[Gemini]** Fixed a race condition where triggering the auto-scroll feature in rapid succession while waiting for the Canvas panel to close could cause duplicate scroll processes to run simultaneously.
  - **[Gemini]** Fixed an issue where gradient fade effects on the top bar and chat history (introduced in a recent Gemini UI update) interfered with custom theme backgrounds.
  - **[Gemini]** Fixed an issue where the correct theme was not being applied due to recent Gemini UI updates. The script now reliably identifies the current chat name to apply matching themes.
  - **[ChatGPT]** Fixed a DOM styling leak where the Project page-specific CSS class remained attached to the layout container after navigating away, causing top gradient fades to be incorrectly hidden on standard chat pages.
  - Fixed layout race conditions where UI elements would occasionally fail to position correctly during rapid screen updates.
  - Fixed an issue where layout update events (like chat width or settings button position) could occasionally be skipped when triggered in rapid succession.
  - Fixed an issue where newly queued UI tasks (such as trailing edge rescheduling) were left trapped in the queue without a requested frame execution, causing subsequent layout updates to be skipped.
  - Fixed a resource leak (zombie timer) during SPA navigation that could cause invalid event triggers.
  - Fixed a race condition where delayed message integrity scans could incorrectly execute after a page navigation, preventing invalid DOM access and erratic layout updates.
  - Fixed a resource leak in the message jump list function where background text indexing tasks (using browser idle callbacks) were not properly canceled upon page navigation or component destruction, leading to redundant background operations.
  - Fixed an issue in the jump list text indexing where rapidly triggered cache updates could overwrite the cancellation reference of an active idle task, leaving the older task running in the background.
  - Fixed an underlying memory leak issue where internal timeouts and event listeners associated with virtual scrolling (waiting for elements to mount) were not properly cleaned up if the user navigated away rapidly.
  - Fixed an issue where errors occurring in certain asynchronous event listeners were silently swallowed instead of being properly caught and logged to the console.

## [1.2.4] - 2026-05-13
- **Bug Fixes**
  - **[ChatGPT]** Addressed the "streaming interrupted" error and UI freezing issues that occurred with models requiring long response times (e.g., Thinking models).
- **Core Changes**
  - **[ChatGPT]** Adjusted the API monitoring mechanism to bypass real-time message generation traffic. This improves stability during continuous conversations.
  - **[ChatGPT]** Enhanced the self-healing logic; real-time message metadata (like exact server timestamps) now synchronizes automatically after a response is complete or the page is refreshed.

## [1.2.3] - 2026-05-11
- **Bug Fixes**
  - **[ChatGPT]** Fixed a critical issue where the chat interface would freeze or stop updating during message generation, particularly when using "thinking" models.
- **Performance Improvements**
  - **[ChatGPT]** Optimized background network monitoring by ignoring unrelated site traffic, reducing CPU and memory overhead during chat sessions.

## [1.2.2] - 2026-05-08
- **Bug Fixes**
  - **[Core]** Fixed a bug where the fixed navigation console would stop following the input area after generating an image or triggering certain UI state changes. The tracking system now correctly handles temporary hidden input areas generated by the site's framework.

## [1.2.1] - 2026-05-07
- **Version History Note**
  - **[ChatGPT]** ChatGPT has once again rolled out its aggressive virtual scrolling update. This release fundamentally overhauls the message tracking and scrolling architecture to fully adapt to this change, replacing previous temporary patches with a more robust, long-term solution.
- **Bug Fixes & Improvements**
  - **[ChatGPT]** Fixed an issue where off-screen messages would disappear from the Jump List in long conversations. The list now accurately reflects the complete chat history regardless of your scroll position.
  - **[ChatGPT]** Resolved a navigation bug where jumping to a distant message would sometimes stop prematurely. The script now progressively scrolls to ensure the target message successfully loads and comes into view.
  - **[ChatGPT]** Fixed an issue where empty "ghost" messages would incorrectly appear in the Jump List due to network lag or invisible background processing.
- **Core Changes**
  - Upgraded the internal message tracking system to synchronize directly with the chat's underlying data structure, rather than relying solely on visible screen elements.
  - Refactored the scrolling engine using platform-specific adapters to isolate ChatGPT's unique loading behaviors, ensuring continued stability for Gemini.

## [1.2.0] - 2026-05-04
- **Version History Note**
  - This update is built directly upon the stable `1.0.5` release. The temporary virtual scrolling patches introduced in the interim `1.1.0` version have been completely rewritten with a fundamentally stronger architecture to better handle ChatGPT's underlying changes.
  - Although ChatGPT has currently reverted their virtual scrolling update, the new API-based message processing ensures the script remains fully functional even if virtual scrolling is introduced again in the future.
- **New Features & Improvements**
  - **[ChatGPT]** Added support for Shared Conversation links (`/share/`). All UI customization and navigation features now work flawlessly on shared chats.
- **Changes & Removals**
  - **[ChatGPT]** Removed the "Scan layout on chat load" feature and the auto-scroll button from the navigation console. This function is no longer required and is incompatible with ChatGPT's updated rendering engine.
- **Core Changes**
  - Overhauled internal message state management and API caching to ensure robust performance, accurate message tracking, and better stability across both platforms.
  - Improved internal architecture by strictly separating platform-specific UI checks from the core message lifecycle manager, enhancing overall stability.

## [1.1.1] - 2026-04-22
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the collapsible button and auto-collapse functionality were not appearing on user messages.

## [1.1.0] - 2026-04-21
- **Bug Fixes & Compatibility**
  - **[ChatGPT]** Fixed a major issue where custom UI elements (such as avatars, timestamps, and navigation buttons) would disappear when scrolling through long conversations. This update adapts the extension to ChatGPT's new virtual scrolling mechanism.
- **Improvements**
  - **[ChatGPT]** Improved the Jump List behavior for long chats. Messages that are temporarily unloaded by ChatGPT will now display a "(Not loaded - Scroll to view)" placeholder instead of a blank line.
- **Core Changes**
  - Rebuilt the internal caching system to track stable container elements instead of inner message content.
  - Implemented a "self-healing" UI architecture. Custom elements now automatically detect when they have been unmounted by the browser and instantly restore themselves when scrolled back into view.

## [1.0.5] - 2024-04-17
- **Maintenance & Stability**
  - Added internal architectural documentation to core utilities (`debounce` and `NavigationMonitor`). This ensures that critical logic for capturing execution context and safe Monkey Patching remains intact and prevents unintended breakage during future refactoring.

## [1.0.4] - 2026-04-16
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the native "Scroll to Bottom" button would sometimes reappear over the UI due to ongoing changes in ChatGPT's site specifications. The script now uses a much more resilient method to detect and hide this redundant button, ensuring it stays hidden even if the site's underlying code structure changes again.

## [1.0.3] - 2026-04-15
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the native "Scroll to Bottom" button would reappear over the UI. The selector was updated to match the latest ChatGPT site specifications to ensure it remains hidden when the navigation console is active.

## [1.0.2] - 2026-04-15
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where navigating to a message via the console or jump list caused the screen to instantly snap back to its previous position. This was due to a recent change in ChatGPT's site specifications.

## [1.0.1] - 2026-04-15
- **Maintenance & Stability**
  - Resolved widespread strict-mode type-checking errors triggered by recent VSCode updates.
  - Adjusted the project workspace configuration (`jsconfig.json`) to restore stable and intended JavaScript validation behavior.
  - Improved internal code typing by adding missing JSDoc annotations to core functions, ensuring proper context resolution and eliminating editor warnings.

## [1.0.0] - 2026-03-21
- **Release:** Initial stable release (Transitioned from public beta).
- **Change:** Removed `@updateURL` and `@downloadURL` from the GitHub script metadata. This change allows users to choose their preferred update method: manual updates via GitHub, or automatic updates via Greasy Fork.

## [1.0.0-b565] - 2026-03-20
- **Core Changes**
  - Refactored internal UI components and utility functions to enforce strict data handling, eliminating potential edge cases and bugs caused by implicit default values.

## [1.0.0-b564] - 2026-03-20
- **Core Changes**
  - Performed a codebase cleanup to remove unused variables and dead logic. This internal maintenance improves code readability and maintainability in preparation for the stable v1.0.0 release.

## [1.0.0-b563] - 2026-03-20
- **Bug Fixes**
  - Fixed a potential memory leak in the theme editor that could occur when opening and closing the settings modal repeatedly.
  - Improved the overall stability of the theme editor's live preview by preventing rare crashes that could happen immediately after the settings window is closed.

## [1.0.0-b562] - 2026-03-20
- **Core Changes**
  - Optimized the internal event definitions using a centralized prefix generator, reducing boilerplate code and improving maintainability.

## [1.0.0-b561] - 2026-03-20
- **Core Changes**
  - Optimized the internal initialization of default settings, reducing the overall script file size and improving structural stability.

## [1.0.0-b560] - 2026-03-20
- **Core Changes**
  - Refactored internal style definitions to remove redundant code, improving maintainability and slightly reducing the overall script file size.

## [1.0.0-b559] - 2026-03-19
- **Core Changes**
  - Refactored internal CSS class and variable definitions to improve codebase maintainability and slightly reduce the overall script size.

## [1.0.0-b558] - 2026-03-19
- **Core Changes**
  - Optimized internal stylesheets to reduce the overall script file size by approximately 16KB, improving load times and resource efficiency.

## [1.0.0-b557] - 2026-03-18
- **Bug Fixes**
  - Fixed an issue where the navigation console might fail to initialize and appear during page transitions or when rapidly toggling settings.
  - Resolved a bug that caused the navigation console to become stuck in an invisible state on pages without a chat input area. The console will now safely appear at the bottom-center of the screen in these cases.
- **Core Changes**
  - Improved internal state management for the navigation console to enhance overall stability and prevent potential future errors.

## [1.0.0-b556] - 2026-03-18
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the navigation console and custom avatars failed to display due to recent structural changes on the ChatGPT website.

## [1.0.0-b555] - 2026-03-18
- **Bug Fixes & Improvements**
  - Improved the overall stability and reliability of the Jump List's scrolling mechanism.
  - Fixed edge-case bugs that could cause the Jump List UI to freeze, disappear, or behave erratically during rapid scrolling or initial loading.

## [1.0.0-b554] - 2026-03-18
- **Performance Improvements**
  - Migrated the underlying settings storage mechanism to an asynchronous API.
  - Improved overall UI responsiveness and eliminated brief browser freezes that could occur when loading or saving configuration changes.

## [1.0.0-b553] - 2026-03-18
- **Performance Improvements**
  - Optimized internal memory usage and UI responsiveness during heavy configuration edits and image processing by removing unnecessary data allocations.

## [1.0.0-b552] - 2026-03-18
- **Security & Improvements**
  - Enhanced the internal cleanup process for custom SVG icons used in themes, ensuring safer parsing and better handling of imported data.

## [1.0.0-b551] - 2026-03-17
- **Core Changes**
  - Refactored the internal CSS generation engine to use Dependency Injection. This decouples the style templates from global platform states and strictly enforces explicit data handling, further improving overall code maintainability and preventing silent rendering bugs.

## [1.0.0-b550] - 2026-03-17
- **Core Changes**
  - Reorganized the internal code structure to eliminate reliance on function hoisting. This architectural improvement establishes a natural execution flow, enhancing code readability and long-term maintainability without affecting the script's functionality.

## [1.0.0-b549] - 2026-03-17
- **Core Changes**
  - Hardened the internal event management system to prevent potential memory leaks during page navigations. This is a defensive structural improvement that ensures long-term performance and stability.

## [1.0.0-b548] - 2026-03-17
- **Core Changes**
  - Resolved an internal type inference issue regarding platform detection to improve code stability and strict type-checking (`ts-check`) compatibility. This structural update does not alter the script's runtime behavior.

## [1.0.0-b547] - 2026-03-17
- **Bug Fixes**
  - Fixed a critical issue introduced in version `1.0.0-b542` that caused the script to crash when navigating between different chats or pages.

## [1.0.0-b546] - 2026-03-17
- **Performance**
  - Optimized the background monitoring logic for the sidebar. This prevents unnecessary layout recalculations, resulting in a smoother and more responsive UI experience.

## [1.0.0-b545] - 2026-03-17
- **Core Changes**
  - Enhanced internal type safety and removed implicit data fallbacks in the theme editor's preview system. This under-the-hood structural improvement prevents potential silent errors and makes the codebase more robust.

## [1.0.0-b544] - 2026-03-17
- **Bug Fixes**
  - Fixed a minor UI issue in the theme editor's color picker caused by a CSS syntax error.

## [1.0.0-b543] - 2026-03-17
- **Bug Fixes**
  - Fixed an issue where an invalid custom icon size could cause display errors, ensuring the layout safely reverts to the default size.
  - Resolved a potential crash related to reading configuration settings during the initialization of the auto-scroll feature.
- **Core Changes**
  - Improved the internal handling of image processing options to prevent unintended behaviors and enhance overall script stability.

## [1.0.0-b542] - 2026-03-17
- **Core Changes**
  - Improved the internal scrolling logic for better reliability and consistency across both ChatGPT and Gemini.
  - Enhanced internal type safety and error handling mechanisms to prevent potential hidden runtime bugs and improve overall script stability.

## [1.0.0-b541] - 2026-03-17
- **Bug Fixes**
  - Fixed a minor UI styling issue where the Jump List's `z-index` was incorrectly calculated on certain platforms.
- **Core Changes**
  - Enhanced internal type safety and overall code quality (this is a structural improvement with no impact on runtime functionality).

## [1.0.0-b540] - 2026-03-17
- **Core Changes**
  - Reduced the overall script file size by optimizing code formatting and indentation.

## [1.0.0-b539] - 2026-03-17
- **Core Changes**
  - Refactored internal asynchronous operations to use the modern ES2024 Promise API (`Promise.withResolvers()`), reducing code nesting and improving maintainability.

## [1.0.0-b538] - 2026-03-17
- **Core Changes**
  - Optimized internal ID generation by adopting modern Web APIs.
  - Removed legacy fallback code to improve overall script efficiency and maintainability.

## [1.0.0-b537] - 2026-03-17
- **Internal Improvements**
  - Corrected minor internal documentation inconsistencies to ensure accurate code references for developers.

## [1.0.0-b536] - 2026-03-17
- **Performance Improvements**
  - Further optimized internal memory management and data processing, reducing browser garbage collection overhead and improving UI responsiveness during long chat sessions.

## [1.0.0-b535] - 2026-03-17
- **Internal Improvements**
  - Improved internal type definitions to enforce stricter type safety and code reliability during the application startup sequence.

## [1.0.0-b534] - 2026-03-17
- **Performance Improvements**
  - Optimized internal memory usage and message tracking, reducing lag and overhead during rapid message generation (streaming).
  - Improved overall UI responsiveness when navigating and interacting with long chat histories.

## [1.0.0-b533] - 2026-03-14
- **Performance Improvements**
  - Fixed a performance bottleneck that could cause UI stuttering or frame rate drops when rendering chat bubble features (such as the collapsible button).
  - Optimized the internal rendering process to ensure smoother scrolling and improved overall application responsiveness.

## [1.0.0-b532] - 2026-03-14
- **Performance Improvements**
  - Optimized the Color Picker in the Theme Editor to reduce processing overhead. Standard color inputs (such as HEX codes and `transparent`) are now applied instantly without causing layout thrashing, resulting in a smoother UI experience while fully maintaining the reliability and safety of complex color parsing.

## [1.0.0-b531] - 2026-03-14
- **Performance Improvements**
  - Optimized memory usage and overall processing speed by eliminating redundant background data cloning operations.
  - Improved the responsiveness of the Settings Panel and Theme Editor when loading menus, saving configurations, and updating live previews.

## [1.0.0-b530] - 2026-03-07
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where message timestamps would fail to load immediately after navigating from certain pages (like the "Explore GPTs" page) back to a normal chat.
  - **[ChatGPT]** Fixed a potential bug where the timestamp feature could become permanently stuck in the wrong state if the browser's privacy settings blocked access to local storage.

## [1.0.0-b529] - 2026-03-07
- **Core Changes**
  - **[ChatGPT]** Optimized the Message Timestamp internal logic by removing unused state tracking and redundant navigation event listeners, resulting in cleaner code and marginally better performance.

## [1.0.0-b528] - 2026-03-07
- **Bug Fixes**
  - Fixed an issue that caused harmless warning messages regarding overlapping performance timers to appear in the browser console during rapid theme updates.

## [1.0.0-b527] - 2026-03-07
- **Bug Fixes**
  - **[ChatGPT]** Fixed a critical issue where the Message Timestamp feature could potentially interfere with the site's normal network connections during page navigation or after clearing browser data.
- **Core Changes**
  - Hardened the network interception logic to ensure it initializes safely and reliably only at the very beginning of the page load, preventing conflicts with the site's internal scripts.

## [1.0.0-b526] - 2026-03-07
- **Bug Fixes**
  - **[ChatGPT]** Fixed a critical issue where turning off the Timestamp feature or navigating between pages could disrupt the site's network communications.
- **Improvements**
  - **[ChatGPT]** Improved the reliability of the Timestamp feature by synchronizing its state to ensure it initializes accurately upon page load.
  - **[ChatGPT]** Safely enforces an automatic page reload when toggling the "Show timestamp" setting to prevent background errors and ensure the feature applies cleanly.

## [1.0.0-b525] - 2026-03-07
- **Bug Fixes & Improvements**
  - Fixed an issue where the background DOM observer might fail to suspend correctly during rapid page loads, layout reconstructions, or when script instances are reloaded.
  - Improved the stability of the observation engine by ensuring that an error in one component's listener does not disrupt the functionality of other components.

## [1.0.0-b524] - 2026-03-07
- **Core Changes**
  - Improved the lifecycle management of the internal element observation engine (`Sentinel`).
  - Added proper teardown mechanisms to ensure no event listeners or internal DOM nodes are left behind if the engine is restarted, eliminating potential memory leaks and enhancing long-term script stability.

## [1.0.0-b523] - 2026-03-07
- **Bug Fixes & Improvements**
  - Fixed a potential issue where internal page-monitoring rules could duplicate during rapid page navigations, preventing gradual performance degradation over time.
  - Improved the overall stability and error handling of the core observation engine (`Sentinel`) when the browser dynamically reconstructs the page structure.

## [1.0.0-b522] - 2026-03-07
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where standing images were not hiding correctly when the newly updated Activity panel was opened.

## [1.0.0-b521] - 2026-03-05
- **Core Changes**
  - Improved configuration and theme data handling by adopting stricter default value checks. This ensures that intentional settings like `0`, `false`, or empty strings (`""`) are accurately preserved and no longer inadvertently overridden by fallback values.
  - Modernized internal object initialization and iteration logic for better code safety and overall script stability.

## [1.0.0-b520] - 2026-03-05
- **Core Changes**
  - Refactored the internal codebase to utilize modern JavaScript APIs, improving code readability and underlying script performance.

## [1.0.0-b519] - 2026-03-05
- **Core Changes**
  - Improved internal task management to ensure background processes (such as data indexing and self-healing checks) are strictly canceled when no longer needed, preventing potential memory leaks and improving overall stability.

## [1.0.0-b518] - 2026-03-05
- **Improvements**
  - Updated the color picker in the theme editor to proactively support modern browser color formats, preventing potential issues where saved colors might fail to load correctly in the UI.

## [1.0.0-b517] - 2026-03-05
- **Performance Improvements**
  - Optimized the internal DOM queries used for detecting and injecting custom avatars, resulting in faster and more efficient rendering during chat updates.
- **Under the Hood**
  - Cleaned up unused style definitions and standardized internal component interfaces to improve overall script stability and maintainability.

## [1.0.0-b516] - 2026-03-05
- **Performance Improvements**
  - Optimized the avatar rendering process to reduce CPU overhead and improve overall responsiveness, especially when loading long chat histories.
  - Eliminated redundant background processing when navigating between pages or restoring chat states, resulting in a smoother user experience.

## [1.0.0-b515] - 2026-03-05
- **Improvements**
  - **[ChatGPT]** Accelerated the layout scan process for Firefox users. The time required to stabilize the layout and prevent scroll issues when loading long conversations has been drastically reduced.

## [1.0.0-b514] - 2026-03-04
- **UI Adjustments**
  - Improved the visibility of items in the navigation JumpList. Hovered or focused items are now clearly highlighted with a background overlay, and the currently active message is distinctly indicated by a thick vertical marker on the left edge and bold text, replacing the previous subtle outline.

## [1.0.0-b513] - 2026-03-04
- **UI Adjustments**
  - Redesigned the message bubble buttons (collapse, previous/next, top) into a cohesive "floating" style (semi-transparent dark background without borders). This matches the look of timestamps and message numbers, making the interface cleaner and more consistent.
  - Unified the size of the bubble buttons to be more compact and perfectly aligned with the top edge of the messages.

## [1.0.0-b512] - 2026-03-04
- **UI Adjustments**
  - Adjusted the vertical position of message numbers to prevent overlap with the message bubble navigation buttons and align them better with timestamps.

## [1.0.0-b511] - 2026-03-03
- **Bug Fixes**
  - Fixed rare errors and crashes that could occur when rapidly switching between chats or immediately closing the Theme Editor.
  - Resolved an edge-case issue in the Navigation Console where using the "Collapse all messages" feature could trigger unintended background scrolling.
- **Core Changes**
  - Improved background task management to ensure that layout scanning and jump list indexing stop completely when navigating away from a chat, preventing ghost updates and conserving browser resources.

## [1.0.0-b510] - 2026-03-02
- **Bug Fixes**
  - Fixed an issue where double-clicking the settings or theme buttons could cause multiple modal windows to open at the same time.

## [1.0.0-b509] - 2026-03-02
- **Performance Improvements**
  - Optimized the **Jump List** filter to reduce input delay and eliminate UI flickering during continuous typing by efficiently reusing UI elements.

## [1.0.0-b508] - 2026-03-02
- **Performance & Fixes**
  - **[Core]** Hardened internal state management to prevent occasional silent UI freezes. The extension can now automatically recover from unexpected page layout errors without requiring a manual reload, greatly improving long-term stability and resilience.

## [1.0.0-b507] - 2026-03-02
- **Performance & Fixes**
  - **[Gemini]** Fixed an issue where the "Load full history on chat load" auto-scroll feature could sometimes fail to trigger or conflict with the site's default scrolling behavior.
  - Improved background memory management across the app by replacing long-running wait states with faster, safely cancellable checks during page navigation.

## [1.0.0-b506] - 2026-03-02
- **Performance & Fixes**
  - **[ChatGPT]** Optimized the calculation logic for standing images, ensuring faster and more reliable layout rendering when switching chats.
  - Fixed an underlying issue where UI updates (such as adjusting to window resizing) could temporarily stall or become unresponsive during page transitions.

## [1.0.0-b505] - 2026-03-01
- **Core Changes**
  - Cleaned up internal configuration by removing obsolete constants and resource keys, improving overall code maintainability.

## [1.0.0-b504] - 2026-03-01
- **Core Changes**
  - Refactored internal event definitions to improve code clarity and maintainability.

## [1.0.0-b503] - 2026-02-25
- **Bug Fixes & Improvements**
  - **[ChatGPT]** Fixed an issue where custom themes would fail to apply to new or renamed chats within a "Project". This occurred because ChatGPT's browser title often remains stuck as "ChatGPT - [Project Name]" until a page reload. The script now bypasses this by extracting the correct chat name directly from the sidebar.
  - **[ChatGPT]** Themes now update instantly when a chat is renamed in the sidebar, without requiring a page reload.

## [1.0.0-b502] - 2026-02-25
- **Bug Fixes & Improvements**
  - **[Jumplist]** Improved text sharpness in the Jump List. This fixes an issue where text could appear slightly blurry on certain operating systems (like Windows) due to hardware acceleration conflicts.
  - Cleaned up redundant internal CSS properties for better long-term UI stability.

## [1.0.0-b501] - 2026-02-25
- **Bug Fixes & Improvements**
  - Fixed a potential layout issue where the top header of long code blocks (which contains the language label and copy button) might scroll out of view instead of properly sticking to the top of the screen.

## [1.0.0-b500] - 2026-02-25
- **Bug Fixes & Improvements**
  - **[ChatGPT]** Fixed a layout issue where code blocks were sometimes squashed, hidden, or cut off due to recent site updates.
  - Improved the scrolling precision of the message navigation buttons (Previous/Next) to ensure they jump to the exact correct position.

## [1.0.0-b499] - 2026-02-23
- **Improvements(Theme Editor)**
  - Enhanced the validation feedback for URL and Title matching patterns.
  - Error messages now specify the exact line number of the issue (such as syntax errors or duplicate patterns), making it much easier to locate and fix mistakes.
  - Long lists of validation errors are now truncated to prevent the modal UI from stretching excessively.

## [1.0.0-b498] - 2026-02-23
- **Bug Fixes**
  - **[Core]** Fixed an issue in the theme editor where malformed regular expression patterns (e.g., empty patterns or those with unescaped slashes) were incorrectly accepted and saved without throwing an error.
- **Core Changes**
  - **[Core]** Strengthened the validation logic for theme match rules to explicitly reject unsupported flags and ensure safer, more consistent pattern parsing across the application.

## [1.0.0-b497] - 2026-02-23
- **Bug Fixes**
  - Fixed an issue where hover effects were incorrectly applied to disabled buttons across various UI components (Theme Editor, Bubble Navigation, Fixed Console).
  - Corrected the text color for duplicate name validation errors in the Theme Editor.
- **Core Changes**
  - Refactored the internal data saving and UI update flow within the Theme Editor to improve overall stability and code maintainability.

## [1.0.0-b496] - 2026-02-22
- **Core Changes**
  - Improved the reliability of the Timestamp and Message Number features during SPA navigation. By strictly resetting and re-evaluating internal states on every URL change, it prevents UI glitches when switching chats or using the browser's back/forward buttons.
  - Optimized performance by delegating the cleanup of injected UI elements directly to the site's native framework.
  - Enhanced the UI rendering engine to safely detect and reconnect with existing elements after page transitions, preventing duplicate timestamps or message numbers.

## [1.0.0-b495] - 2026-02-21
- **Improvements**
  - Optimized internal state management to prevent conflicts with the website's native rendering engine (e.g., hydration errors).
  - Improved compatibility with fast page navigation and the browser's back/forward buttons, ensuring UI elements like custom buttons and avatars reliably restore without leaving visual artifacts.
  - Enhanced UI stability with a self-healing mechanism that automatically redraws script elements if the website unexpectedly reloads a chat bubble.
  - Conducted general code cleanups and removed obsolete internal functions for better overall performance.

## [1.0.0-b494] - 2026-02-21
- **Bug Fixes**
  - Fixed an issue in the settings panel where the label and tooltip for the auto-scroll feature were incorrectly unified.
  - **[ChatGPT]** The setting label has been restored to "Scan layout on chat load" to properly reflect its behavior.
  - **[Gemini]** The setting label has been restored to "Load full history on chat load" to properly reflect its behavior.

## [1.0.0-b493] - 2026-02-21
- **Enhancements**
  - **[Theme]** Improved visual consistency by automatically applying the site's default surface color to the assistant's bubble when the background color is set to "Auto" (unset). This ensures text remains readable over custom window backgrounds, overriding the site's native transparent behavior.
  - **[UI]** Updated tooltips in the theme editor for all background color settings to explicitly document that users can manually enter "transparent" to make backgrounds fully transparent.

## [1.0.0-b492] - 2026-02-20
- **Bug Fixes**
  - **[Gemini]** Fixed an issue where hidden screen reader text (e.g., "Your prompt") was incorrectly included in the Jump List preview for user messages due to recent UI changes.

## [1.0.0-b491] - 2026-02-20
- **Performance Improvements**
  - Reduced CPU load and prevented browser lag while the AI is actively generating (streaming) messages.
  - Optimized background layout monitoring to ignore irrelevant content expansion. UI elements (such as chat width and standing images) are now only recalculated when the actual window size changes or when scrollbars appear/disappear, ensuring smoother performance.

## [1.0.0-b490] - 2026-02-20
- **Bug Fixes & Improvements**
  - Improved compatibility and performance by migrating to an in-memory state management system. This eliminates potential conflicts with underlying website frameworks (like React) that could previously cause redundant processing or missing UI elements.
  - Fixed an issue where rapidly navigating between chats or switching pages during active text generation could corrupt the custom UI. Internal caches and states are now instantly cleared the moment a URL change begins, preventing race conditions.
- **Core Changes**
  - Removed legacy DOM-based tracking classes to keep the page structure clean and avoid interference with the original site's rendering cycle.

## [1.0.0-b489] - 2026-02-20
- **Bug Fixes**
  - **[Sentinel]** Fixed an issue where element detection could fail after SPA page navigation or long background tab inactivity.
- **Core Changes**
  - **[Sentinel]** Restored stable shared DOM detection architecture with added self-healing capabilities.
  - **[Sentinel]** Improved robustness during CSS rule deletion to prevent unexpected execution errors.

## [1.0.0-b488] - 2026-02-19
- **Bug Fixes**
  - Fixed a critical issue where custom UI elements (message counters, avatar icons, and bubble buttons) would disappear when navigating back to a previously visited chat.
  - Fixed an issue where avatars and other features occasionally failed to load for newly generated messages in real-time.
  - Improved the internal element scanning logic to correctly identify and re-process cached DOM elements restored by the platform's router.

## [1.0.0-b487] - 2026-02-13
- **Performance**
  - **Smoother Interactions**: The automatic repair system now waits for the browser to be idle before running. This prevents interface stuttering (jank) if a repair is triggered during high-load activities like fast scrolling or resizing the window.

## [1.0.0-b486] - 2026-02-13
- **Performance & Stability**
  - **Smart Monitoring Pause**: The background stability monitor now intelligently pauses while the AI is generating a response. This ensures smooth scrolling and generation performance by preventing unnecessary checks during active streaming.

## [1.0.0-b485] - 2026-02-13
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the **Navigation Console** failed to reposition correctly when the input area resized sometimes.
- **Improvements**
  - **[ChatGPT]** Improved the visual alignment of **Toast notifications**, ensuring they are now perfectly centered relative to the input form.

## [1.0.0-b484] - 2026-02-13
- **Fixes & Improvements**
  - **Auto-Recovery System**: Fixed an issue where avatars and navigation controls would disappear after leaving the tab inactive or during long chat sessions.
  - **Smart Self-Healing**: The extension now automatically detects if the chat interface has become desynchronized (e.g., due to browser memory saving or page updates) and repairs itself instantly without needing a reload.
  - **Active Monitoring**: Added a heartbeat mechanism that continuously ensures the interface remains stable even while you are actively using the chat or scrolling through long history.

## [1.0.0-b483] - 2026-02-12
- **Performance Improvements**
  - Improved UI responsiveness when loading custom theme images (backgrounds, avatars). Image processing is now handled in the background to prevent the browser from momentarily freezing, especially when using high-resolution files.

## [1.0.0-b482] - 2026-02-12
- **Bug Fixes**
  - **[ChatGPT]** Fixed a visual glitch where the theme would briefly revert to default during page navigation. The previous theme is now correctly preserved while the chat title loads, restoring smooth and seamless transitions.

## [1.0.0-b481] - 2026-02-12
- **Bug Fixes**
  - Fixed an issue where avatar icons would sometimes disappear when navigating back to a previously loaded chat (e.g., using the browser's "Back" button or switching chats).
  - Implemented a self-healing mechanism that automatically checks for and restores missing avatars after page navigation completes.

## [1.0.0-b480] - 2026-02-11
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where message bubbles would briefly flash or lose styling when the assistant finished responding. This was resolved by reverting to a more stable CSS selector strategy.

## [1.0.0-b479] - 2026-02-11
- **Core Changes**
  - **[Sentinel]** Optimized DOM detection performance. 
  - **[Sentinel]** Improved error handling and memory efficiency.

## [1.0.0-b478] - 2026-02-11
- **Bug Fixes**
  - **[Gemini]** Fixed an issue where standing images were not visible on Gem detail pages.

## [1.0.0-b477] - 2026-02-08
- **Bug Fixes**
  - **[Navigation]** Fixed an issue where the **Jump List** would sometimes display incomplete text for assistant messages. The search index now correctly refreshes after a message finishes generating, ensuring the full content is available for searching and previewing.

## [1.0.0-b476] - 2026-02-08
- **User Interface**
  - **Theme Editor**: Improved `ESC` key handling for better usability. Pressing `ESC` during sub-actions (such as renaming a theme or confirming deletion) now cancels the current action and returns to the main view, rather than immediately closing the entire settings modal.

## [1.0.0-b475] - 2026-02-07
- **Bug Fixes**
  - Fixed a synchronization issue in the **Navigation Console** where the current message counter could display incorrect values (e.g., `[11/10]`) after editing a message.
  - Eliminated a visual glitch where the total message count would momentarily spike at the start of a response generation.

## [1.0.0-b474] - 2026-02-07
- **UX Improvements**
  - **[Settings]** Enhanced the readability of dropdown menus in the settings panel. Options now display user-friendly labels (e.g., "Input Top", "Header") instead of raw internal values.
  - **[Theme Editor]** Window background settings (Size, Position, Repeat) now explicitly label the unset state as **"(Default)"**, making it clearer when the theme is falling back to system defaults.
- **Visual Fixes & Improvements**
  - **[ChatGPT]** Fixed a regression where the message counter border in the navigation console was invisible. It now uses the default border style.
  - **[Gemini]** Updated the message counter border style to match the navigation buttons for a more consistent look.

## [1.0.0-b473] - 2026-02-07
- **Improvements**
  - **[Core]** Optimized internal CSS generation templates to remove redundant property definitions and improve code clarity.
  - **[UI]** Fixed a styling definition in the Bubble UI (collapsible buttons) to prevent potential conflicts where background settings could be unintentionally reset.

## [1.0.0-b472] - 2026-02-07
- **UI/UX Improvements**
  - **[Theme Editor]** Adjusted the default initial color in the picker for unset fields. The cursor now positions at the visual center of the selection area (instead of the edge) to facilitate easier color adjustment.

## [1.0.0-b471] - 2026-02-07
- **Documentation**
  - **[Theme Editor]** Updated the tooltip for the **User Font** setting to clarify that the selected font is also applied to the chat input area.

## [1.0.0-b470] - 2026-02-06
- **Improvements**
  - **[Theme]** The **User Font** setting is now automatically applied to the chat input area, ensuring a consistent typing experience without the need for separate configuration.
  - **[Theme Editor]** The input area preview now dynamically updates in real-time when modifying the User's font settings.

## [1.0.0-b469] - 2026-02-06
- **Bug Fixes**
  - **[ChatGPT]** Fixed visual glitches where the "Copy code" button was misplaced and tables were rendered incorrectly.
  - **[ChatGPT]** Removed unnecessary horizontal and vertical scrollbars that appeared on standard messages and tables, restoring the correct native layout.

## [1.0.0-b468] - 2026-02-05
- **Improvements**
  - **[Theme]** Enhanced the styling for **Tables** and **Quotes** to better blend with your custom theme.
    - Reverted the behavior from **b464** (which preserved native styles but caused disjointed designs). Instead, the script now automatically generates matching background colors based on your chosen text color.
    - This "Tone-on-Tone" approach ensures that tables and quotes are clearly distinguishable and readable, regardless of the colors you select.

## [1.0.0-b467] - 2026-02-05
- **Core Changes**
  - Reduced script size by removing redundant comments.

## [1.0.0-b466] - 2026-02-05
- **Core Changes**
  - Further reduced script size by moving `EVENTS` documentation and `Disposable` type definitions to the external type definition file.

## [1.0.0-b465] - 2026-02-05
- **Core Changes**
  - Reduced script size by removing redundant comments and simplifying JSDoc.

## [1.0.0-b464] - 2026-02-05
- **Improvements**
  - **[Theme]** Refined the theme engine to better respect the native styling of **Tables** and **Emphasized text**.
    - Table headers and bold/italic text will no longer be forcibly overwritten by the theme's text color.
    - This fixes readability issues where table headers could become invisible (e.g., white text on white background) depending on the applied theme.

## [1.0.0-b463] - 2026-02-05
- **Bug Fixes**
  - Fixed a style conflict where the navigation console's selection highlight ignored the custom **Border Radius** defined in themes. The highlight outline now correctly matches the shape of your message bubbles.
  - Corrected the highlight behavior for image messages to preserve their native rectangular shape instead of forcing rounded corners.

## [1.0.0-b462] - 2026-02-04
- **Performance**
  - Optimized internal message tracking logic to improve responsiveness in long conversations. This reduces lag during UI updates, such as resizing the window or changing settings.

## [1.0.0-b461] - 2026-02-04
- **Bug Fixes**
  - **[Config]** Fixed a validation loophole where invalid numbers (`NaN`) could be saved, preventing potential layout issues in themes.

## [1.0.0-b460] - 2026-02-04
- **Improvements**
  - Improved the internal logic for numeric sliders. The "Auto" (default) position is now calculated dynamically based on the step value, ensuring better compatibility with future configuration updates.

## [1.0.0-b459] - 2026-02-03
- **Refactoring**
  - **[Internal]** Performed code cleanup by removing unused legacy selector definitions across both platforms.

## [1.0.0-b458] - 2026-02-03
- **Performance Improvements**
  - **[ChatGPT]** Improved scrolling and rendering performance by optimizing the internal logic used to detect assistant message bubbles. This update removes computationally expensive CSS selectors (`:has()`) in favor of more efficient DOM traversal.

## [1.0.0-b457] - 2026-02-03
- **Performance**
  - Optimized rendering performance by applying CSS containment to message containers. This reduces browser layout calculation overhead, resulting in smoother scrolling and better performance during long chats or streaming.

## [1.0.0-b456] - 2026-02-03
- **Performance Improvements**
  - **[ChatGPT]** Improved scrolling performance and responsiveness by optimizing how message styles are calculated and applied.
  - **[Core]** Reduced CPU overhead during chat indexing and navigation by optimizing internal message role detection.

## [1.0.0-b455] - 2026-02-02
- **Improvements**
  - **[Theme Editor]** Refactored the internal logic to dynamically generate UI labels, tooltips, and options directly from the central configuration schema. This ensures complete consistency between the settings logic and the displayed interface.

## [1.0.0-b454] - 2026-02-02
- **Core Changes**
  - **[Config]** Hardened configuration validation logic. Importing JSON settings containing invalid values (e.g., selection options that do not exist) will now automatically reset those fields to safe defaults instead of causing errors.
  - **[Refactor]** Centralized the management of default configuration values to a single source of truth, eliminating redundancy and ensuring consistency across the application.

## [1.0.0-b453] - 2026-02-02
- **Core Changes**
  - **[Refactor]** Centralized configuration definitions into a unified `CONFIG_SCHEMA`, improving system stability and developer maintainability.
  - **[UI]** Settings menus are now dynamically generated from the schema, ensuring consistent validation and display logic.

## [1.0.0-b452] - 2026-02-02
- **Core Changes**
  - Refactored the script initialization process to validate the platform environment earlier. This internal change improves code logical flow and maintainability.

## [1.0.0-b451] - 2026-02-01
- **Improvements**
  - Centralized the configuration logic for UI sliders (Chat Width, Bubble Padding, Border Radius). This ensures consistent range limits and behavior across the Settings Panel and Theme Editor.
  - Optimized the handling of "Auto" values in slider controls, eliminating hardcoded limits and ensuring smoother interaction.

## [1.0.0-b450] - 2026-02-01
- **Core Changes**
  - Refactored the configuration system to store style values (such as padding, border radius, and chat width) as pure numbers instead of text strings. This improves data consistency and validation.
  - Centralized the management of CSS units (e.g., `px`, `vw`), separating raw data from visual presentation for better maintainability.
- **UI Improvements**
  - Streamlined the logic for sliders in the **Settings Panel** and **Theme Editor**, binding them directly to numeric values for more robust operation and accurate live previews.

## [1.0.0-b449] - 2026-02-01
- **Core Changes (Config)**
  - Refactored configuration validation to use a centralized schema, improving the reliability and consistency of settings storage.
  - Implemented strict validation for settings like **Icon Size** to ensure values match predefined options exactly.
  - Fixed data type inconsistencies where numeric settings were treated as strings, ensuring proper behavior with UI sliders.
  - Adjusted validation thresholds for **Chat Content Max Width** to correctly handle the "Auto" default state.

## [1.0.0-b448] - 2026-01-31
- **Performance Improvements**
  - Optimized the message caching mechanism to reduce browser load when scrolling through chat history, while maintaining instant responsiveness for real-time messages.
- **Core Changes**
  - Implemented a "Smart Append" logic that dynamically verifies the order of messages in the DOM, ensuring the internal data remains consistent regardless of how messages are loaded.

## [1.0.0-b447] - 2026-01-31
- **Performance Improvements**
  - Optimized the rendering process for the **Settings Panel** and **Theme Editor**, reducing overhead when opening these menus.
- **Core Changes**
  - Refactored the internal state management system (`ReactiveStore`) to minimize unnecessary data copying, improving overall UI responsiveness and memory efficiency.

## [1.0.0-b446] - 2026-01-31
- **Refactoring**
  - Simplified internal CSS generation logic by removing redundant constants. This improves code maintainability without changing any functionality.

## [1.0.0-b445] - 2026-01-31
- **Fixes**
  - **[ChatGPT]** Updated the root container detection to use a robust fallback strategy (prioritizing attribute existence, falling back to structure) to prevent future breakages.

## [1.0.0-b444] - 2026-01-31
- **Fixes**
  - **[ChatGPT]** Fixed an issue where custom background colors and images were not applying due to changes in ChatGPT's site structure.
  - **[ChatGPT]** Fixed the Navigation Console failing to scroll to messages, also caused by the recent site structure updates.

## [1.0.0-b443] - 2026-01-30
- **Fixes**
  - **[Navigation]** Fixed an issue where assistant messages appeared empty in the Jump List during active sessions (origin of regression unknown). The list now automatically refreshes the text for the latest or incomplete messages when opened.

## [1.0.0-b442] - 2026-01-30
- **Bug Fixes**
  - Fixed layout synchronization issues where UI elements failed to adjust correctly during CSS transition animations. This ensures smoother tracking and correct positioning for panels like the Gemini Canvas/Immersive Panel.

## [1.0.0-b441] - 2026-01-29
- **Performance & Stability**
  - Optimized the internal layout observation system to reduce processing overhead during window resizing or UI updates.
  - Implemented stricter resource cleanup logic to prevent memory leaks, improving stability during long sessions and frequent chat navigation.

## [1.0.0-b440] - 2026-01-29
- **Performance Improvements**
  - Optimized the mechanism for detecting when message generation completes, resulting in lower CPU usage during streaming.
  - Removed redundant background polling processes, switching to a more efficient event-driven detection method.

## [1.0.0-b439] - 2026-01-29
- **Performance & UX**
  - **[ChatGPT]** Optimized the "Layout Scan" (Auto-Scroll) feature for smoother performance and reduced system load.
  - **[Gemini]** The chat history loading process now temporarily fades out content, matching ChatGPT's behavior for a cleaner look.
  - Reduced visual clutter during layout scans and history loading by temporarily hiding the Navigation Console and Standing Images.
- **Bug Fixes**
  - Fixed Toast Notification alignment (e.g., "Scanning layout...") to center correctly over the chat input area, ensuring proper positioning regardless of sidebar state.

## [1.0.0-b438] - 2026-01-29
- **Core Changes**
  - **[Performance]** Optimized the CSS selectors used by the Sentinel system for detecting new messages. By removing complex negation rules, browser style calculation overhead is reduced, improving rendering performance.

## [1.0.0-b437] - 2026-01-29
- **Performance Improvements**
  - Optimized the message monitoring system by replacing continuous background observation with an efficient periodic cleanup strategy.
  - Reduced CPU overhead during message streaming, resulting in a smoother and more responsive experience, particularly in long conversations.

## [1.0.0-b436] - 2026-01-29
- **Documentation**
  - Fixed internal JSDoc definition for the `REMOTE_CONFIG_CHANGED` event to correctly state that it does not carry a payload, aligning the documentation with the actual code behavior.

## [1.0.0-b435] - 2026-01-29
- **UI/UX Improvements**
  - **[Theme Editor]** Added clear visual feedback for disabled inputs. Fields and buttons now appear dimmed with a "not-allowed" cursor to indicate they cannot be interacted with.
  - **[Theme Editor]** Prevented theme selection changes while a Rename or Delete action is in progress to avoid accidental state inconsistencies.

## [1.0.0-b434] - 2026-01-28
- **Internal Improvements**
  - Optimized the internal CSS generation engine to eliminate redundant style definitions, reducing the overall script footprint and improving performance.

## [1.0.0-b433] - 2026-01-28
- **Bug Fixes**
  - Fixed a UI glitch where the jump input field and message counter could duplicate when using the `Alt+N` shortcut while the navigation console was focused.
  - Fixed a crash (`TypeError`) that occurred when closing the Jump List using keyboard shortcuts while typing in the filter box.

## [1.0.0-b432] - 2026-01-28
- **Refactoring**
  - **[CSS Architecture]** Implemented a **Component Root Scoping** strategy to improve style stability. This major refactor replaces the reliance on `!important` with specific Root IDs for UI components (Settings Panel, Modals, Fixed Nav, etc.), ensuring custom styles apply reliably without brute force.

## [1.0.0-b431] - 2026-01-28
- **Refactoring**
  - **[Core]** Major refactor of the styling architecture to centralize CSS generation. This change reduces code duplication and improves internal maintainability.
  - **[UI]** Standardized the design of common UI elements (such as buttons and input fields) across the Settings Panel and Theme Editor, ensuring a consistent appearance.
  - **[Internal]** Improved the robustness of style generation logic by explicitly handling component prefixes.
- **Bug Fixes**
  - **[UI]** Restored the ability to close the Color Picker popup by pressing the `Esc` key.

## [1.0.0-b430] - 2026-01-27
- **UI Improvements**
  - **[Settings]** Improved the vertical alignment of toggle buttons in the settings panel to ensure they are centered within their rows.
  - **[JSON Modal]** Tightened the layout by removing excess whitespace from the status area when no messages are displayed.

## [1.0.0-b429] - 2026-01-27
- **Bug Fixes**
  - Prevented keyboard shortcuts (e.g., `Alt+N`) from triggering unintended actions when the navigation console is hidden (such as on the "New Chat" page).
  - Fixed UI artifacts where input fields would persist or counters would disappear incorrectly when navigating between chats.

## [1.0.0-b428] - 2026-01-27
- **New Features**
  - **[Navigation] Keyboard Shortcuts:** You can now navigate through messages using keyboard shortcuts.
    - `Alt + ↑ / ↓`: Jump to Previous / Next message.
    - `Alt + Shift + ↑ / ↓`: Jump to First / Last message.
    - `Alt + J`: Open the Jump List.
    - `Alt + N`: Focus the Message Number input.
    - *Note:* This feature includes smart throttling to ensure smooth, visible transitions when keys are held down.
- **Refactoring**
  - **[Settings]** The internal configuration structure has been refactored. Features that depend on others (like "Auto collapse" depending on "Collapsible button") are now logically nested, improving stability and settings management.

## [1.0.0-b427] - 2026-01-26
- **UX Improvements**
  - Message numbers and navigation counters now appear immediately when the assistant starts streaming a response, rather than waiting for the generation to complete.

## [1.0.0-b426] - 2026-01-26
- **Core Improvements**
  - Replaced the legacy polling mechanism with a smart "Integrity Scan" that runs when the browser is idle. This improves performance and ensures UI elements (avatars, buttons) render reliably, even if you scroll or interact with the page immediately after loading.

## [1.0.0-b425] - 2026-01-26
- **Performance Improvements**
  - Optimized the responsiveness of side panels (Canvas, File Panel, etc.). Opening and closing panels is now more efficient, removing redundant processing loops.

## [1.0.0-b424] - 2026-01-26
- **Performance Improvements**
  - Improved performance when resizing the window or toggling the sidebar by migrating to `ResizeObserver`, eliminating unnecessary layout recalculations.

## [1.0.0-b423] - 2026-01-26
- **Performance Improvements**
  - The script now intelligently skips unnecessary checks during text streaming, ensuring a smoother experience and lower CPU usage during active chat generation.

## [1.0.0-b422] - 2026-01-26
- **Refactoring**
  - Refactored internal constants to remove unused definitions.
  - Standardized DOM data attribute access in the Navigation Console to improve maintainability.

## [1.0.0-b421] - 2026-01-26
- **Bug Fixes**
  - Fixed a synchronization issue in the **Theme Editor** where the live preview failed to update its fallback (default) settings when the configuration was reloaded.

## [1.0.0-b420] - 2026-01-26
- **Bug Fixes**
  - **[Settings]** Fixed an issue where the "Console Position" setting would remain interactive even when the "Navigation console" feature was disabled. It now correctly reflects the disabled state.

## [1.0.0-b419] - 2026-01-26
- **Code Cleanup**
  - Removed unused CSS variables.

## [1.0.0-b418] - 2026-01-26
- **Performance Improvements**
  - **[Gemini]** Optimized the internal lookup mechanism for the chat history container, reducing processing overhead during cache updates and layout calculations.

## [1.0.0-b417] - 2026-01-26
- **Fixes**
  - Fixed an issue in the Theme Editor where the scroll position and input focus were reset when clicking "Apply".
- **Core Changes**
  - Refactored `ThemePreviewController` to centralize style application logic, reducing code duplication and improving maintainability.

## [1.0.0-b416] - 2026-01-25
- **Refactoring**
  - Removed unused logic to streamline the codebase.

## [1.0.0-b415] - 2026-01-25
- **Bug Fixes**
  - Fixed memory leak issues where the Settings Panel would accumulate event listeners and subscriptions upon re-rendering.
  - Fixed an issue where the Color Picker failed to properly dispose of its popup and global listeners when the settings menu was closed or updated.

## [1.0.0-b414] - 2026-01-25
- **Core Improvements**
  - **[Internal]** Completely rebuilt the settings and modal UI engine (`UIBuilder`). This architectural change reduces script overhead, improves maintainability, and ensures a snappier interface when opening menus or editing themes.
- **User Interface**
  - **[Settings]** All buttons and inputs in the Theme and JSON editors are now disabled while saving or importing data. This prevents errors and data corruption caused by rapid clicking or concurrent actions.
  - **[Settings]** The JSON configuration modal no longer closes when clicking the background area. This prevents accidental loss of unsaved edits; it must now be closed explicitly via the "Cancel" button or Esc key.
- **Bug Fixes**
  - **[Theme Editor]** Fixed an issue where the live preview would stop updating correctly after switching themes or reloading the form.
  - **[Theme Editor]** Fixed validation logic so that error messages (e.g., for invalid colors or regex patterns) appear and clear correctly.

## [1.0.0-b413] - 2026-01-25
- **Fixes**
  - **[AutoScroll]** Fixed a bug where the layout scan (ChatGPT) or auto-scroll (Gemini) would incorrectly trigger when sending a new message in a short conversation. The system now correctly distinguishes between the initial page load and active user interaction.

## [1.0.0-b412] - 2026-01-24
- **Fixes & Improvements**
  - **[Core]** Improved stability when switching chats by immediately cancelling background tasks and pending operations.
  - **[UI]** Fixed visual bugs where interface elements (buttons, counters) could remain visible or duplicate after navigating to a new page.

## [1.0.0-b411] - 2026-01-24
- **Bug Fixes**
  - Fixed a critical race condition where receiving a new message during a full-page update (e.g., loading history or changing settings) could cancel pending tasks, resulting in missing timestamps or navigation buttons.
  - Resolved a potential issue where timestamps could be generated twice if multiple updates occurred simultaneously.
- **Core Improvements**
  - Refactored internal task scheduling to isolate real-time message processing from global UI refreshes, ensuring consistent display state during rapid interactions.

## [1.0.0-b410] - 2026-01-24
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where the **"Scan layout on chat load"** feature (Firefox only) would sometimes fail to trigger on chats with long histories. The detection logic has been improved to ensure messages are loaded before deciding whether to run the scan.

## [1.0.0-b409] - 2026-01-24
- **Performance Improvements**
  - Significantly optimized the rendering logic for **Timestamps**, **Message Numbers**, and **Navigation Buttons**. Operations are now processed in asynchronous batches, preventing UI freezes particularly in long conversations.
  - Improved the efficiency of real-time timestamp updates to ensure smooth performance while messages are streaming.
- **Core Changes**
  - Enhanced resource management during page navigation to prevent memory leaks and ensure immediate cleanup of stale UI elements.
  - Hardened internal state consistency to prevent errors when switching between chats rapidly or canceling operations.

## [1.0.0-b408] - 2026-01-24
- **Core Improvements**
  - Centralized UI rendering logic (Avatars, Buttons, Timestamps) into a unified batch processor. This reduces layout thrashing and prevents individual rendering errors from stopping the entire UI update.
  - Improved memory handling by ensuring background tasks are strictly cancelled and cleaned up during rapid updates or navigation.
- **Bug Fixes**
  - Fixed a potential issue where avatar icons could be duplicated within the same conversation turn.

## [1.0.0-b407] - 2026-01-24
- **Performance Improvements**
  - Optimized the rendering logic for message bubble features (Collapsible buttons, Navigation buttons).
  - Reduced layout lag and improved general responsiveness in long conversations by implementing efficient batch processing for UI updates.

## [1.0.0-b406] - 2026-01-24
- **UI & Settings**
  - Consolidated the settings for message navigation buttons. The separate toggles for "Sequential nav buttons" and "Scroll to top button" have been unified into a single **Bubble nav buttons** option (enabled by default) to simplify the settings panel.
- **Core Changes**
  - Refactored the `BubbleUIManager` architecture to handle navigation buttons more efficiently. This internal change optimizes how buttons are defined and rendered, reducing redundant DOM operations and improving code maintainability.

## [1.0.0-b405] - 2026-01-24
- **Fixes**
  - Resolved internal inconsistencies in variable access within style templates to improve code stability.

## [1.0.0-b404] - 2026-01-23
- **Performance Improvements**
  - **[Core]** Applied rendering optimizations to **Message Numbers** and **Timestamps**. These features now update more efficiently by batching DOM reads and writes, further reducing stutter during rapid scrolling or loading large chats.
- **Bug Fixes**
  - **[Core]** Fixed an issue where background rendering tasks for numbers and timestamps could persist briefly after navigating to a new page, potentially causing errors or wasted processing.

## [1.0.0-b403] - 2026-01-23
- **Performance Improvements**
  - **[Core]** Optimized the avatar injection process by strictly separating DOM reading (measurement) and writing (mutation) phases. This reduces layout thrashing, resulting in smoother scrolling and faster rendering, especially in long chats.
- **Bug Fixes**
  - **[Core]** Improved resource management during page navigation. Pending avatar rendering tasks are now immediately cancelled when switching chats to prevent errors on stale elements and potential memory leaks.

## [1.0.0-b402] - 2026-01-23
- **Performance Improvements**
  - [Jumplist] Optimized the logic for building the Jump List index. This reduces memory allocation and CPU overhead, leading to faster processing of long chat histories.

## [1.0.0-b401] - 2026-01-23
- **Performance Improvements**
  - **[ChatGPT]** Optimized styling logic for Project pages. Replaced expensive CSS selectors (`:has`) with efficient JavaScript class injection to reduce browser rendering overhead and improve responsiveness.

## [1.0.0-b400] - 2026-01-22
- **Bug Fixes**
  - Fixed a potential issue where the loading animation might persist under specific navigation scenarios (e.g., visiting pages without chat messages).
  - Resolved a rare edge case where the application theoretically could remain in a "loading" state if a theme failed to apply due to network errors.

## [1.0.0-b399] - 2026-01-22
- **Performance Improvements**
  - **[ChatGPT]** Optimized internal CSS selectors to reduce browser resource usage, resulting in smoother scrolling and faster response times, especially in long conversations.
  - Refactored the internal scrolling mechanism to ensure consistent and stable behavior across different platforms.

## [1.0.0-b398] - 2026-01-22
- **Performance Improvements**
  - **[ChatGPT]** Optimized internal CSS selectors by removing complex queries (`:has`). This significantly reduces browser load, resulting in smoother scrolling and better responsiveness during long chat sessions.
- **Bug Fixes**
  - Fixed a logic issue in stream detection where message completion signals could be misread. The script now strictly scopes checks to the active conversation turn, ensuring UI elements trigger reliably after a response finishes.

## [1.0.0-b397] - 2026-01-22
- **New Features**
  - Added a **visual loading indicator** to the settings button. The icon now spins and highlights (default: orange) to indicate background activity during page initialization, theme updates, and auto-scrolling.
- **Fixes**
  - Improved page type detection logic to correctly identify pages without active conversation history, ensuring proper script initialization.

## [1.0.0-b396] - 2026-01-21
- **UI Improvements**
  - **[Jumplist]** Enforced a strict layout constraint to display exactly 20 messages at a time, ensuring consistent appearance across different browsers and platforms.
- **Performance**
  - **[Jumplist]** Optimized the virtual scrolling buffer size to align with the new 20-item display limit, ensuring smooth rendering performance during immediate scrolling.

## [1.0.0-b395] - 2026-01-21
- **Performance**
  - **[Jumplist]** Improved the performance of the **Jump List**, especially in long conversations. Message text is now indexed in the background (idle time) to prevent the browser from freezing when opening the list.

## [1.0.0-b394] - 2026-01-21
- **Improvements**
  - **Persistent Image Cache**: Cached images (avatars, standing images, backgrounds) are now preserved when temporarily navigating to pages where the script is disabled (e.g., Library, GPTs). This improves performance and prevents flickering when returning to the chat.
  - **Network Retry Logic**: Fixed an issue where images that failed to load due to temporary network errors would not retry. Failures are now reset upon session initialization or navigation, allowing for recovery.

## [1.0.0-b393] - 2026-01-21
- **UI Changes**
  - Updated the **Settings** button icon to a "Palette" style to better reflect the script's focus on theming and visual customization.
- **Core Improvements**
  - **Memory Safety**: Completely refactored the internal resource manager (`BaseManager`) to prevent memory leaks. It now enforces a strict cleanup order for event listeners, observers, and timers across all features.
  - **Stability**: Enhanced application lifecycle reliability. The script now handles initialization sequences and page navigation cleanup more robustly, ensuring smooth transitions between chats without lingering background processes.
- **Performance Improvements**
  - Optimized the theming engine to use native CSS variables. This improves rendering performance when applying themes or resizing the window.
  - Optimized DOM observation (Sentinel) for both ChatGPT and Gemini to ignore already processed messages, significantly reducing processing overhead during chat updates.
  - Disabled the redundant "self-healing" monitor for avatars to decrease observer load.
  - Migrated internal state tracking for messages from data attributes to CSS classes. This reduces style calculation overhead and improves responsiveness in long conversations.
  - Optimized the DOM observation engine (`Sentinel`) by consolidating selector rules, reducing the number of injected CSS animation rules by 50%.
  - Optimized the message discovery process by restricting the search scope to the specific chat container (`main` or `#chat-history`). This prevents unnecessary scanning of the entire page (e.g., sidebars, settings), improving efficiency during cache rebuilds.
- **Bug Fixes**
  - **[Gemini]** Fixed a critical issue where the browser would freeze if **Auto-Scroll** (Load full history) was triggered while the **Canvas (Immersive Panel)** was active.
    - To prevent layout conflicts, the script now automatically closes the Canvas panel before starting the scroll process and displays a toast notification ("Canvas closed for auto-scroll") to keep you informed.
  - Fixed an issue where inconsistent variable naming could prevent certain theme text colors from being applied correctly.
  - Fixed an issue where **Message Timestamps** could potentially be lost when using the browser's Back/Forward buttons or navigating between chats.
  - Resolved a critical bug where UI customizations (avatars, buttons) would stop functioning if navigation occurred while auto-scrolling.
  - Improved the reliability of timestamp data collection to ensure early API requests are captured correctly during page load.
  - Prevented redundant "real-time" timestamp logging when loading existing chat history.
- **Refactor / Internal Improvements**
  - Refactored the internal theme application logic to ensure more reliable loading of styles and custom images, preventing potential race conditions.
  - Refactored the settings UI generation logic to be metadata-driven, reducing code duplication.
  - Refactored the settings button positioning logic (`ensureButtonPlacement`) to better align internal method names with their actual behavior.
  - Removed unused legacy code from the `UIManager` to improve project maintainability and reduce complexity.
  - Removed legacy attribute management logic to simplify the message processing pipeline and ensure code consistency.
  - Refactored the internal management of CSS variables to improve code stability and maintainability.
  - Hardened the internal event handling logic to ensure listeners are cleaned up reliably, preventing potential conflicts during page navigation.
  - Added robust safeguards to prevent errors during asynchronous UI updates and page transitions.
  - Added safeguards to the settings UI engine to prevent errors caused by duplicate rendering attempts.
  - Refactored internal icon definitions using a factory pattern to reduce code redundancy.
  - Refactored notification toasts to use browser-synchronized animations, ensuring smoother transitions and reliable cleanup of resources when closed.

## [1.0.0-b329] - 2026-01-17
- **New Features**
  - **[Navi Console]** Introduced a **Hybrid Positioning System** for the Navigation Console. You can now choose to embed the console directly into the site header or keep it floating above the input area.
  - **[Smart Positioning]** Implemented an auto-fallback mechanism for the "Header" position setting. The console will automatically move to the "Input Top" position if the screen is too narrow (under 960px) or if side panels (like Canvas or File Panel) are open. This prevents the navigation controls from overlapping with the site's native toolbar.
  - **[Settings]** Added a "Console Position" option to the settings panel to switch between **Header** integration and **Input Top** positioning.
- **Improvements**
  - **[Jump List]** The Jump List layout now automatically adapts to the console's position, expanding downwards when placed in the header to ensure content remains visible.
- **Core Changes**
  - **[UI]** Refactored the core `Select` component to support data-driven option handling and flexible layout configurations.
  - **[Config]** Implemented a robust **Auto-Repair Mechanism** for user settings. If configuration data (such as options or feature toggles) becomes corrupted or missing due to manual editing or errors, the script now automatically restores safe defaults to prevent crashes.
  - **[Config]** Enhanced validation logic for the **Navigation Console Position** setting to ensure it always falls back to a valid location ("Input Top") if an invalid value is detected.
- **Performance & Fixes**
  - Fixed a memory leak issue where the application became sluggish after importing settings or extensively using the Theme Editor.
  - Optimized memory usage by ensuring temporary configuration data is immediately released when closing the settings modal, eliminating the need to reload the page to restore performance.

## [1.0.0-b322] - 2026-01-17
- **UI Improvements**
  - Simplified the **Navigation Console** interface. The "Top" and "End" buttons are now always visible, removing the need to hold `Ctrl` for basic navigation.

## [1.0.0-b321] - 2026-01-16
- **Bug Fixes**
  - **[ChatGPT]** Fixed an issue where timestamps would fail to appear for the initial message when starting a new chat.
  - **[ChatGPT]** Resolved a bug where timestamps would disappear when navigating back to an existing chat via the sidebar.
  - **[ChatGPT]** Improved the stability of timestamp data caching to ensure consistent display during page transitions and browser history navigation.

## [1.0.0-b320] - 2026-01-16
- **Fixes & Improvements**
  - **[ChatGPT]** Hardened the **Message Timestamp** feature. The underlying API interception logic has been refactored to be more secure and reliable, resolving potential race conditions when loading chat history.

## [1.0.0-b319] - 2026-01-15
- **New Features**
  - Added a **Sticky Input Mode** to the navigation console. Right-clicking (desktop) or long-pressing (mobile) the message counter now cycles through `Normal`, `Ctrl`, and `Shift` modes.
    - *Note: This implementation provides a means to access modifier-based actions on mobile devices, but does not imply full mobile support.*

## [1.0.0-b318] - 2026-01-15
- **Bug Fixes**
  - **[Fixed Navigation]** Fixed a visual glitch introduced in b312 where the navigation console would briefly appear at incorrect coordinates during chat transitions or initial load. It now remains invisible until correctly positioned.
  - **[Fixed Navigation]** Improved positioning reliability to prevent the console from being misplaced when the chat input area is momentarily invisible or resizing.

## [1.0.0-b317] - 2026-01-15
- **UI Changes**
  - The role indicator and message counter now remain visible when holding the **Shift** key, ensuring context is always available.

## [1.0.0-b316] - 2026-01-15
- **Performance Improvements**
  - **[Nav Console]** Optimized rendering logic to minimize browser layout recalculations (Reflow) by updating DOM elements only when their values actually change.

## [1.0.0-b315] - 2026-01-15
- **Improvements & Fixes**
  - **[Nav Console]** Improved the robustness of modifier key handling to prevent the UI from getting stuck in "Ctrl" or "Shift" mode after switching windows or performing system shortcuts.
  - **[Jump List]** Resolved a usability conflict where using modifier keys in the search input (e.g., for capitalization or IME operations) would inadvertently trigger navigation commands and close the list.

## [1.0.0-b314] - 2026-01-15
- **UI Improvements**
  - **[Nav Console]** Standardized the layout spacing within the Fixed Navigation Console. All buttons and element groups now have consistent, uniform gaps for a cleaner visual appearance.
- **Bug Fixes**
  - Restore icon definition for `bulkExpand`

## [1.0.0-b313] - 2026-01-15
- **Code Maintenance**
  - Removed unused CSS definitions related to QTB's drag-and-drop functionality to clean up the codebase.

## [1.0.0-b312] - 2026-01-15
- **UI Enhancements (Nav Console)**
  - Replaced text labels with intuitive **icons** for the role switcher to improve visual clarity.
  - Added **color coding** to role indicators (Gray for Total, Blue for User, Red for Assistant) for quicker recognition.
  - The role indicator is now a proper button, improving accessibility and click responsiveness.
- **Performance**
  - Significantly optimized rendering logic to eliminate UI lag and forced reflows during mouse interactions.

## [1.0.0-b311] - 2026-01-15
- **UI/UX Improvements**
  - Added the ability to switch the active role filter (Total / Assistant / User) by right-clicking on the message counter numbers, providing an alternative to clicking the role label.
  - Updated the tooltip on the counter to explicitly mention the new right-click functionality.

## [1.0.0-b310] - 2026-01-15
- **UI/UX Improvements**
  - **[ChatGPT]** Hidden the native "scroll to bottom" button to reduce UI clutter and prevent redundancy with the Navigation Console.

## [1.0.0-b309] - 2026-01-15
- **New Features**
  - **Compact Navigation Console (Experimental)**
    - Right-click the Role label to cycle through roles (Total / Asst / User).
    - Holding modifier keys toggles between 3 operation modes:
      - **Normal:** Navigation buttons function as Prev / Next (Right-click to jump to Top / End).
      - **Ctrl:** Navigation buttons function as Top / End.
      - **Shift:** Reveals action buttons (Layout Scan [ChatGPT] / Auto Scroll [Gemini], and Bulk Collapse).
- **Improvements**
  - **Navigation Console:** Improved the message jump input logic for better usability.
    - Entering a number larger than the total message count now jumps to the last message, and numbers less than 1 jump to the first message.
    - Decimal inputs are now strictly ignored to prevent invalid navigation.

## [1.0.0-b303] - 2026-01-13
- **Refactor / Internal Improvements**
  - Optimized the configuration loading logic within `ConfigManager` to resolve internal warnings and improve code cleanliness.
  - Applied general code quality improvements and linting fixes (e.g., standardizing variable declarations) across the codebase.

## [1.0.0-b302] - 2026-01-12
- **Bug Fixes**
  - **[ChatGPT]** Restored the **Message Timestamp** functionality which stopped working in `b299` update due to lifecycle optimizations.
  - **[Core]** Improved the reliability of network data interception during page load and navigation to ensure no data is missed before the UI is fully initialized.

## [1.0.0-b301] - 2026-01-12
- **Core Improvements**
  - Refactored the **Auto-Scroll** feature (used for layout scanning on ChatGPT and history loading on Gemini) to share a unified base architecture. This improves code maintainability and ensures consistent behavior across platforms.
  - Optimized the initialization process for platform adapters by removing redundant lifecycle calls.

## [1.0.0-b300] - 2026-01-12
- **Core Improvements**
  - Unified the layout calculation logic for standing images across ChatGPT and Gemini. This internal optimization reduces the script's file size without changing any existing functionality.
  - Refactored the core logic for calculating standing image dimensions and positioning into a shared helper, improving maintainability.

## [1.0.0-b299] - 2026-01-12
- **Core Changes**
  - **[Architecture]** Completely overhauled the application lifecycle management. The script now handles page navigation and state transitions (between active chats and unsupported pages) much more reliably.
- **Bug Fixes & Optimizations**
  - **[Memory]** Fixed a potential memory leak where internal event listeners were not being properly removed when switching between chats.
  - **[Performance]** Improved navigation handling to immediately suspend script operations when visiting excluded URLs, preventing unnecessary background processing and timeout errors.

## [1.0.0-b298] - 2026-01-12
- **Fixes**
  - Hardened the internal `CustomModal` logic to strictly verify the dialog state before display, preventing crashes during rapid or concurrent interactions.

## [1.0.0-b297] - 2026-01-12
- **New Features**
  - **Storage Quota Safeguards:** Implemented a comprehensive safety mechanism to prevent data corruption when local storage is full.
  - **Visual Warnings:** Added clear warning banners in the Settings Panel, Theme Editor, and JSON Editor to alert users when the configuration size limit is reached.
  - **Action Blocking:** Operations that increase data size (like "New Theme" or "Copy") are now automatically disabled when storage is full to prevent save errors.
- **Improvements**
  - **JSON Editor:** The "Save" button is now properly disabled if the input content exceeds the storage limit.
  - **Error Handling:** Improved save operations to provide immediate feedback if a storage error occurs, rather than failing silently.
  - **Sync Logic:** Warning states now automatically clear when a valid, smaller configuration is loaded from another tab.

## [1.0.0-b296] - 2026-01-10
- **Core Changes**
  - Robust initialization process.

## [1.0.0-b295] - 2026-01-10
- **Core Changes**
  - Refactored the internal listener registration system to improve code stability and maintainability across supported platforms.

## [1.0.0-b294] - 2026-01-10
- **Core Changes**
  - **Initialization Logic**: Refactored the internal startup sequence (`BaseManager`, `UIManager`) to fully support and await asynchronous operations. This change hardens the application against race conditions, ensuring the UI and settings are perfectly synchronized before being interactive.

## [1.0.0-b293] - 2026-01-10
- **User Interface**
  - **[General]** Fixed an issue where the "Settings updated in another tab" warning was hidden in the JSON settings modal. It now displays correctly above the action buttons.

## [1.0.0-b292] - 2026-01-08
- **Bug Fixes**
  - **[Theme Editor]** Fixed a runtime error that occurred when clearing the "Title Patterns" or "URL Patterns" fields.
  - **[Core]** Improved the reliability of form inputs by adding safeguards against invalid numeric values (NaN) and optimizing event listener handling.

## [1.0.0-b291] - 2026-01-08
- **Core Changes**
  - **[Stability]** Improved the handling of numeric inputs (number fields and sliders) to ensure that invalid or incomplete values are safely treated as null, preventing state corruption.

## [1.0.0-b290] - 2026-01-08
- **Core Changes**
  - **[Internal]** Optimized the event binding mechanism in the form engine to eliminate redundant listeners and improve runtime efficiency.
  - **[Stability]** Enhanced the robustness of input element detection and value setting to prevent potential errors with specific input types (e.g., file inputs).

## [1.0.0-b289] - 2026-01-08
- **[Stability]** Fixed a potential issue where internal data errors were silently ignored during processing. The system now strictly validates data integrity to prevent unexpected behavior or settings corruption.

## [1.0.0-b288] - 2026-01-08
- **[Internal]** Updated `ReactiveStore` documentation to accurately reflect its event notification logic. This change clarifies how state updates are propagated internally and has no impact on user-facing features.

## [1.0.0-b287] - 2026-01-06
- **Fixes**
  - **Theme Editor**: When creating a new theme, it now initializes as a "blank slate" that dynamically inherits from global default settings, rather than creating a static copy of the current configuration.
- **Core Changes**
  - Modernized the internal ID generation logic within the form engine (`slice` instead of `substr`) to align with modern web standards and improve consistency across the codebase.

## [1.0.0-b285] - 2026-01-02

> Note: This is the first public beta release, consolidating all changes from internal builds v1.0.0-b1 through v1.0.0-b284.

- **Major Changes**
  - **Unified Script**: Merged `ChatGPT-UX-Customizer` and `Gemini-UX-Customizer` into a single script (**AI-UX-Customizer**). It now automatically detects and adapts to the active platform.
  - **Storage Overhaul**: Completely restructured how settings are saved. This resolves browser storage quota limits and improves synchronization performance between tabs.
- **New Features & UX**
  - **JSON Import**: Added a "Append" mode. You can now hold `Ctrl` while clicking the **Import** button to append new settings with your existing configuration instead of overwriting them.
  - **Theme Editor**:
    - Unified separate padding sliders into a single control for simpler adjustment.
    - Added index numbers to the theme selection list to help track order when moving items.
  - **Color Picker**: Added support for closing the popup using the `ESC` key.
- **Core Improvements**
  - **Performance**: Extensive internal refactoring (Reactive UI, centralized styling, virtual scrolling) to improve responsiveness and reduce memory usage.
  - **Performance**: Improved the responsiveness of **Jump List** operations on Chromium-based browsers.
  - **Stability**: Fixed resource leaks and improved reliability when navigating between pages.
  - **Architecture**: Transitioned the Settings Panel and Modals to a reactive, schema-driven UI architecture.
  - **Refactoring**: Extensive internal restructuring and modernization of the codebase to enhance maintainability and stability.

---

> The following is the changelog for GPTUX/GGGUX prior to integration.

## [2.3.5] - 2025-12-18
- **Fixes**
  - **[GPTUX]** Added the `/apps` page to the exclusion list to prevent the script from running on Apps pages.

## [2.3.4] - 2025-12-17
- **Fixes**
  - **[GPTUX]** Fixed an issue where the page header would scroll away with the chat content. It now correctly stays fixed at the top of the screen.
  - **[GPTUX]** Removed residual border lines and shadows around the header area to ensure a seamless look when using custom background images.

## [2.3.3] - 2025-12-17
- **Fixes**
  - **[GPTUX]** Added the `/images` page to the exclusion list to prevent the script from running on image generation pages.

## [2.3.2] - 2025-12-17
- **Fixes**
  - **[GPTUX]** Fixed an issue where standing images were not displayed on Project pages.

## [2.3.1] - 2025-12-16
- **Fixes**
  - **[GPTUX]** Updated core layout selectors to adapt to recent changes in ChatGPT's website structure, ensuring proper scrolling and theme application.
  - Fixed a visual regression where custom background images were scrolling with the chat content. Backgrounds are now correctly fixed in place.

## [2.3.0] - 2025-12-11
- **Performance & Stability**
  - **[GGGUX]** Optimized message monitoring logic to target the static chat history container. This prevents the creation of redundant observers during long conversations, improving overall performance.
  - Refined the internal observation strategy to apply platform-specific settings (deep vs. shallow monitoring). This ensures reliable message detection on Gemini while maintaining efficiency on ChatGPT.
- **Fixes**
  - Fixed an issue where changing the "Icon size" in settings resulted in low-quality, blurry images. The script now correctly regenerates the optimized images whenever the size is modified.
  - **[GPTUX]** Fixed an issue where the "Chat content max width" setting and standing images were not working due to recent ChatGPT UI changes. Updated selectors to target the new DOM structure.

## [2.2.2] - 2025-12-07
- **Style Updates**
  - **[GGGUX]** Added support for custom background images on the Gem Manager page by making the container transparent.
- **Fixes**
  -  Fixed a potential crash that could occur when closing the jump list immediately after hovering over an item.
- **Core Changes**
  - Refactored internal UI components and centralized shared styles to improve consistency and maintainability.
  - Optimized the initialization process and code structure.

## [2.2.1] - 2025-12-06
- **New Features**
  - Added a real-time **Configuration Size Indicator** to the JSON settings modal. It monitors config size against recommended (5MB) and hard (10MB) limits, using text colors (yellow/red) to warn of potential storage issues.
  - Added visual feedback (loading cursor, status messages) and robust error handling during file reading.
- **Fixes**
  - Fixed an issue where the text editor would not auto-focus or reset scroll position when opening the JSON settings modal.
- **Style Updates**
  - [GPTUX] Added support for custom background images on ChatGPT Project pages by making the header transparent.
  - [GPTUX] Removed default borders and shadows from the chat header to ensure a seamless appearance when using custom background images.

## [2.2.0] - 2025-12-05
- **New Features**
  - **URL Pattern Matching:** You can now apply themes based on the URL path in addition to the page title. URL matches take priority for faster switching.
    - Example (ChatGPT Project): `/123456abcdef789012ghijklmnopq345/i`
    - Example (Gemini Gem): `/gem\/abc123456789/i`
  - Added a **"URL Patterns"** field to the Theme Editor.
  - **[GPTUX] Auto-collapse User Messages:** Added an option to automatically collapse long user queries upon loading. This saves screen space and requires the "Collapsible button" feature to be enabled.
- **UI/UX Improvements**
  - **Responsive Settings UI:** The Settings Panel and Theme Editor now automatically adapt their size and layout for smaller screens.
    - The Theme Editor switches to a single-column layout on narrower windows to prevent overlap.
    - Added scroll support to the Settings Panel for better accessibility on small displays.
- **Core Changes**
  - Introduced `NavigationMonitor` for faster and more reliable detection of page navigation and URL changes.
  - Refactored the internal event system to prevent conflicts and ensure smoother operation.
- **Fixes**
  - Fixed an issue where clicking the settings button while typing could accidentally submit the chat message.
  - Fixed the Color Picker popup remaining floating/detached when scrolling the settings panel. It now auto-closes on scroll.
  - Improved resource cleanup to prevent potential memory leaks from lingering timers or listeners.
  - **[GGGUX]** Fixed an issue where **Standing Images** failed to reappear when switching between Gems.
  - **[GPTUX]** Improved theme logic to prevent the default theme from briefly flashing during page transitions.
  - **[GPTUX]** Fixed an issue where the top toolbar obscured the custom background on project pages, due to recent changes in ChatGPT specifications. It is now transparent, ensuring consistent background visibility.

## [2.1.0] - 2025-12-02
- **UX Improvements**
  - Enabled real-time layout updates during message streaming. These updates were previously suppressed to optimize performance, but the restriction has been lifted to ensure the UI remains visually consistent during user interactions.
- **UI Improvements**
  - **[Modal Standardization]**
    - Buttons now follow a consistent order (Cancel, Apply, Save) across all menus.
    - The "Save" button is now visually highlighted as the primary action.
    - Enforced uniform button widths for a cleaner look.
  - **[JSON Settings]** Improved button layout for better usability. File operations (Export, Import) are now separated from dialog actions (Cancel, Save) to prevent accidental clicks.
- **Core Improvements**
  - Enhanced internal security and stability, including better compatibility with strict browser security environments (CSP).

## [2.0.0] - 2025-11-28
- **New Features**
  - **Interactive Jump List Preview**: The message preview tooltip in the Navigation Console is now interactive. You can select and copy text directly from the preview without the popup closing unexpectedly.
    - **Tip:** To quickly select all text within the preview, simply **triple-click** the text.
  - **[GPTUX]** Added support for **Research Panel** and **Activity Panel**. Standing images are now automatically hidden when these panels are open to prevent visual clutter.
  - **Relocation**: Moved the settings button to the input area for better accessibility and reduced visual clutter.
  - **Config Storage Increase**: The maximum configuration size has been increased from 4.8MB to 10MB, providing more space for themes and embedded images.
    - *Note:* As stated in the README, please remember that embedding large local images is intended primarily for temporary layout verification.
- **Bug Fixes & Improvements**
  - **[GPTUX] Avatar Logic**: Refactored avatar injection to be turn-based, improving stability and fixing layout issues with dynamic content like "Thinking" processes.
  - **[GPTUX] Navigation Fix**: Fixed unexpected scrolling jumps when using navigation buttons on image-only messages.
  - **[GPTUX] Layout Fix**: Fixed an issue where custom avatars overlapped with **Deep Research** result containers; avatars are now hidden on these reports.
  - **[GPTUX] Timestamp Positioning**: Improved the positioning and stability of message timestamps.
  - **[GGGUX] Auto Scroll**: Fixed an issue where the **Auto Scroll** feature failed to trigger on certain chats by introducing a grace period for the initial check.
  - **Theme Editor**:
    - Copied themes are now inserted immediately below the selected theme.
    - Deleting a theme now intelligently selects the adjacent theme instead of selecting the 'Default Settings'.
  - **UI Stability**:
    - Fixed an issue where theme styles could persist on excluded pages.
    - Prevented duplicate insertion of navigation buttons (collapsible, sequential nav, etc.).
    - Settings save errors (e.g., storage full) are now handled gracefully without unhandled console warnings.
  - **Responsiveness**: Significantly improved the responsiveness of floating UI elements (Settings button, Navigation console, Standing images) during window resizing and panel transitions using frame-synced updates.
  - **Smooth Transitions**: Implemented smooth visual tracking for panel transitions (Sidebar, Canvas, File panels), eliminating visual jumps.
  - **History Navigation**: Improved compatibility with other browser extensions by implementing a safer method for restoring history navigation handlers (`pushState`/`replaceState`).
- **Performance & Internal**
  - **Refactored Sentinel Library**: The class now enforces a mandatory `prefix` (utilizing `OWNERID`) during initialization. This ensures distinct CSS animation names, allowing multiple scripts to run simultaneously on the same page without interfering with each other's DOM detection logic.
    - **Performance**: Switched internal implementation to use the `CSSStyleSheet` API (`insertRule`/`deleteRule`) instead of text manipulation, resulting in cleaner and faster style injection.
  - **Optimized Message Lookup**: Implemented O(1) lookup in `MessageCacheManager` using a `Map`-based cache, improving performance in long chats.
  - **Efficient Rendering**: Implemented DOM element caching for the Navigation Console to reduce overhead during updates.
  - **Modernized Core**: Updated utility functions to use modern browser APIs (`structuredClone`, `crypto.randomUUID`) and standardized internal logic.
  - **Safer Scrolling**: Refactored scrolling to use standard CSS `scroll-margin-top`, eliminating DOM hacks.
  - **Robust Lifecycle**: Hardened event listener management and improved the shutdown process for cleaner unloading and better stability on excluded pages.
  - **Refactored Initialization**: Centralized initialization logic in `ThemeAutomator` and simplified the script entry point.
  - **Style Tweaks**: Increased avatar icon margin for better visual spacing.

## [1.8.0] - 2025-11-16
- **New Features**
  - **[GPTUX]** Added a new **Message Timestamp** feature to display the creation time for each message (enabled by default). This feature intercepts API requests to load historical timestamps and records new ones in real-time.
  - **[GPTUX]** A "Show timestamp" toggle has been added to the settings panel to control this feature.
- **Core Changes**
  - Changed the script execution timing (`@run-at`) from `document-idle` to `document-start`. This is a foundational change required for API interception for Timestamps.
  - Hardened core lifecycle logic (`Sentinel`, `ObserverManager`) to ensure robust operation when running at `document-start`, particularly improving how page navigation completion is detected.
  - Improved observer performance and isolation by refactoring panel/toolbar observers (like the one for the settings button) to use their own dedicated `Sentinel` instances. This allows for cleaner setup and teardown.
  - Updated the main `Sentinel` prefix to `OWNERID + APPID` to ensure no conflicts between other scripts.
- **Fixes & Improvements**
  - **[GPTUX]** Implemented dynamic repositioning for the settings button. It will now automatically move to the left to avoid overlapping with the ChatGPT header toolbar (e.g., when the 'Share' button appears).

## [1.7.2] - 2025-11-13
- **Bug Fixes**
  - Fixed an issue where URL hash changes (e.g., `#settings`) were incorrectly detected as a full page navigation.
  - **[GPTUX]** This resolves a bug where the layout scan would repeatedly trigger when opening, closing, or navigating within the native ChatGPT settings modal, and fixes the associated UI sluggishness.

## [1.7.1] - 2025-11-13
- **Bug Fixes**
  - Fixed an issue in the **JSON Modal** and **Theme Modal** where validation error messages would persist even after correcting the invalid data and resubmitting.

## [1.7.0] - 2025-11-10
- **New Features**
  - **[GPTUX]** Added a **Layout Scan** feature specifically for **Firefox** users to mitigate scroll position jumps caused by late-loading messages or images. This includes a new "Scan layout on chat load" toggle in the settings panel and a manual trigger button in the navigation console.
- **Fixes**
  - **[GPTUX]** Fixed an issue where the navigation console would not reposition correctly when the text input area was resized.
  - **[GGGUX]** Fixed a bug where the "Load full history" auto-scroll feature did not trigger correctly on chat load.
- **Refactoring**
  - Refactored the internal `Logger` to be class-based and added a new `badge()` method for greatly improved console log readability during debugging.
  - Other internal code refactorings.

## [1.6.1] - 2025-10-25
- **Improvements**
  - **Performance**: [GPTUX/GGGUX] Optimized the creation of frequently repeated UI elements (avatars, bubble navigation buttons, message numbers) by using `cloneNode` instead of creating them from scratch each time. This reduces rendering overhead, especially in long conversations.
- **Internal**
  - **Refactoring**: [GPTUX/GGGUX] Refactored the theme editor's live preview update logic for better performance and maintainability. Previews now update granularly only for the relevant section, and the underlying event handling code has been centralized.

## [1.6.0] - 2025-10-19
- **Features**
  - **General**: Added a guard to automatically disable the script on unintended pages (e.g., `/gpts` or `/library` on ChatGPT) to prevent unexpected issues.
  - **Navigation**: Added a "Bulk Collapse/Expand" button to the **right end** of the navigation console to collapse or expand all messages at once (moved from the right of the input area).
  - **Navigation**: [GGGUX] Added an "Auto-Scroll" button to the **left end** of the navigation console to load the entire chat history. This button is designed to allow you to manually auto-scroll specific chats while normally disabling the `Load full history on chat load` function.
  - **UX**: [GGGUX] The auto-scroll process can now be canceled by pressing the `ESC` key.
  - **Navigation**: [GPTUX] Added a function to detect image-only messages and assign message numbers.
  - **Navigation**: [GPTUX] As a fallback for the above feature, a manual "Rescan DOM" button has been added to the **left end** of the navigation console. Normally, there is no need to use it.
- **Improvements**
  - **Performance**:
    - To enhance UI responsiveness while the AI is generating long responses, most UI processing is now paused during streaming. As a result, elements like the navigation console counters and the message jump list will update only after the response is fully complete. This change significantly reduces lag and stuttering.
    - Dynamically optimize icon image qualities to improve loading performance in chats with a large number of messages.
    - Removed the JavaScript-based message height calculation, now handling it with CSS only to significantly reduce rendering overhead.
  - **Navigation**:
    - Improved scroll navigation to target individual messages, enabling precise movement to content like images within a turn.
    - Image-only messages are now displayed as `(Image)` in the jump list for better clarity.
  - **UI/UX**:
    - The tooltip for the "Bulk Collapse/Expand" button now dynamically updates to show the next action (e.g., "Collapse all").
    - Changed the default value display for sliders in the settings panel from "Default" to "Auto".
- **Fixes**
  - **UI**: [GPTUX] Fixed an issue where the "message collapse/expand button" was not displayed on Chromium-based browsers.
  - **Theming**: [GPTUX] Fixed an issue where the input area background color specified in a theme was not applied correctly.
  - **Layout**: [GPTUX] Fixed an issue where changing the chat width would incorrectly affect the input area width.
- **Internal**
  - **Architecture**: Major refactoring to improve performance and maintainability.
    - Introduced a new rendering pipeline that separates DOM reads and writes (`withLayoutCycle`) and batches UI updates into `requestAnimationFrame` to prevent layout thrashing.
    - Overhauled the observation logic for better efficiency and reliability.
    - Refactored the settings panel management to an object-driven architecture based on a declarative UI schema. This change simplifies the addition of new settings, improves maintainability, and ensures more robust synchronization between the UI and the configuration data.
  - **Config**: Removed the legacy configuration compression feature, standardizing on a human-readable JSON format for storage.

## [1.5.5] - 2025-09-26
- **Fixes**
  - **Message Navigation:**
    - [GPTUX] Due to yet another page structure change in **ChatGPT** (less than a day after the previous fix), message navigation required another adjustment.
      - Updated the scroll container selector once more to match the latest DOM structure.
- **Debugging**
  - Added debug logging to make it easier to detect early when the scroll container selector changes. 

## [1.5.4] - 2025-09-25
- **Fixes**
  - **Message Navigation:**
    - [GPTUX] Fixed broken message navigation caused by recent page structure changes in ChatGPT.
      - Updated the scroll container selector to the new DOM structure.
    - Adjusted the target element in `scrollToElement()` to ensure correct scrolling.

## [1.5.3] - 2025-09-13 (private)
- **Fix**
  - Fixed message number being displayed at the end of the preview tooltip.

## [1.5.2] - 2025-09-13 (private)
- **New Feature: Message Number Indicators**
  - Adds a sequential number indicator to the corner of each message bubble for easy identification.
  - Makes it simple to cross-reference messages with the counters in the Navigation Console and the Jump List.
  - The number's position is fixed to the outer corner of the bubble (top-left for assistant, top-right for user), ensuring it expands outwards and does not interfere with other UI elements as the number of digits increases.
  - Visibility is linked to the "Navigation Console" feature; numbers are only displayed when the console is enabled in the settings.

## [1.5.1] - 2025-09-13
- **Refactor: Jump List Performance Overhaul**
  - The Jump List feature has been re-implemented to use virtual scrolling. This ensures high performance and a smooth, responsive experience, even in chats with thousands of messages, while significantly reducing memory usage.
- **Fix**
  - The highlighted item in the jump list now correctly synchronizes when navigating messages with the main navigation console buttons.
  - [GGGUX] The Jump List now correctly extracts the main answer text, ignoring the "Show thought process" section, for both the list items and the preview tooltip.

## [1.5.0] - 2025-09-08
- **New Feature: Jump List Navigation**
  - Introduced a "Jump List" feature for instant navigation to any message in the chat.
  - Click on the "Assistant:", "Total:", or "User:" labels in the navigation console to open the message list.
  - Features a dynamic filter to search for messages by plain text or regular expressions (e.g., `/pattern/i`).
  - Hovering over or using arrow keys on a list item displays a full preview of the message content.
  - Full keyboard support for filtering and list navigation (Arrow keys, Enter, Esc, etc.).
- **Script Metadata**
  - Updated the `@description` to include the new navigation capabilities.

## [1.4.0] - 2025-09-05
- **[GPTUX] Refactoring**
  - Minor refactoring.
  - Version alignment with `GGGUX`.
- **[GGGUX] New feature: Auto-load full chat history**
  - Added a new feature that automatically loads the entire chat history when opening a chat, eliminating the need to manually scroll up multiple times.
  - Enabled by default; can be toggled in **Settings Panel → "Load full history on chat load"**.
  - Provides user feedback with a toast notification (including a *Cancel* button) during loading.
  - Uses Gemini’s native progress bar to robustly load all messages.
  - Activates only for chats with more than 20 messages, and scrolls back to the latest message once loading is complete for a seamless experience.
  - If the auto-load chat history feature terminates too early, edit the script directly and increase the following value to `3000`: Inside `class AutoScrollManager`, change `APPEAR_TIMEOUT_MS: 2000,`

## [1.3.8] - 2025-09-03
- **UI manager refactoring for stability & performance**
  - Fixed an issue where the **"Toggle All"** button could incorrectly appear on empty chats after navigation. The visibility state is now managed via the message cache for consistency.
  - Improved performance by refactoring **AvatarManager** and **StandingImageManager** to use the centralized `MessageCacheManager` instead of redundant DOM queries.
  - Enhanced code clarity by renaming `ObserverManager._processTurnSingle` to `observeTurnForCompletion` and updating JSDoc documentation.

## [1.3.7] - 2025-08-31
- **Performance Enhancements**
  - Made theme application asynchronous: non-image styles (colors, fonts) were applied instantly, while images are loaded in the background with a smooth transition.
  - Optimized avatar height calculation to run once per message injection instead of recalculating all messages on every update.
  - Implemented an in-memory cache with an LRU eviction policy and a 10MB size limit to prevent excessive memory usage.
- **Stability & Bug Fixes**
  - Re-architected the core event handling model to be fully event-driven using a `Sentinel`, resolving race conditions during SPA navigation.
  - Removed the old DOM-scanning method (`scanForExistingTurns`) and its related logic in favor of the new event-driven approach.
  - Hardened UI injection logic by validating target elements before processing.
  - **Theme Modal**: Fixed a bug where the reserved name **"Default Settings"** could be used for custom themes.
- **Code Quality & Refactoring**
  - Standardized all debounced instance method calls to use `.bind(this)` to prevent `this` context errors.
  - Added a `destroy` method to all manager classes that use the EventBus, and prevented memory leaks by managing and releasing subscriptions as an array.
  - Moved the main Observer creation process at app startup from `PlatformAdapter` to `ObserverManager`. `PlatformAdapter` now focuses on providing platform-specific processing, and `ObserverManager` clarifies its role as the central orchestrator.
  - Removed dead code related to the previous sidebar observer.
  - Improved the robustness of navigation button container creation to prevent duplication.
  - **Theme Manager**: Decomposed the monolithic `applyThemeStyles` into `_ensureStylesheets`, `_applyNonImageVariables`, and `_applyImageVariables`. This clarified synchronous vs. asynchronous processing and improved maintainability. Also cached the dynamic stylesheet DOM reference to avoid redundant lookups.
  - **Theme Modal Component**: Introduced `_saveConfigAndHandleFeedback` to consolidate repetitive `try/catch` logic for saving configuration and showing feedback, reducing duplication across multiple handlers.
  - **Bubble UI Refactoring**: Merged `CollapsibleBubbleManager`, `SequentialNavManager`, and `ScrollToTopManager` into a single, unified `BubbleUIManager`.　Also Moved all platform-specific bubble logic into the `PlatformAdapter`. This simplifies the main controller, reduces code duplication, and improves maintainability.

## [1.3.6] - 2025-08-26
- **New Features**
  - **Auto-select Latest Message**: The navigation console now automatically selects the most recent message when a chat is opened.
- **Bug Fixes**
  - [GGGUX] **Infinite Scroll Handling**: Fixed an issue where the navigation console index became misaligned after older messages were loaded via infinite scroll.
- **Improvements & Refactoring**
  - **Observer Overhaul**: Reduced DOM observation scope to the minimum necessary, with observers now pausing during page transitions and resuming afterward. Added dedicated observers for Canvas and file panel.
  - **Event Handling Optimization**: Input field changes are now skipped early, and already-processed turns are not re-processed, reducing redundant operations.
- **For Developers**
  - **Feature (Logger Extension)**: Added a `debug` log level and support for `time()` / `timeEnd()` for simple performance measurement.
  - **Feature (PerfMonitor)**: Introduced a lightweight monitor that aggregates and logs function call frequency, useful for diagnosing issues such as excessive observer firing.
  - **Feature**: Added a `developer` section to the JSON configuration, allowing log level customization.
  - **Improvement**: Extended functionality of the debug utility `toggleBorders`.

## [1.3.5] - 2025-08-25 (private)
- Internal development version

## [1.3.4] - 2025-08-23 (private)
- **Refactoring**
  - **Observer Initialization**: Centralized all observer startup logic into the `PlatformAdapter` class to improve code structure and maintainability. This change also removed a redundant resize event listener and other obsolete code.
- **Fixes**
  - **Stability**: Resolved a potential memory leak in the streaming message observer and fixed a race condition in the avatar injection logic, improving long-term stability.
  - [GPTUX] **Stability**: Enhanced the robustness of the title and sidebar observers to ensure more reliable change detection.

## [1.3.3] - 2025-08-22
- **Refactoring**
  - **Style Management**: Restructured `STYLE_DEFINITIONS` by UI section and introduced `ALL_STYLE_DEFINITIONS` for unified processing, improving readability and maintainability.
  - **Constants**: Replaced magic numbers for delays and retry counts with constant objects, enhancing clarity.
  - **Settings Panel**: Reordered feature toggles to match the UI layout for a more intuitive configuration.
- **Feature Improvements**
  - **Performance**: Overhauled DOM Observation: Introduced a hybrid system using CSS animation sentinels for high-frequency events and a lightweight, debounced `MutationObserver` for low-frequency updates, eliminating streaming UI lag.
  - **Performance**: Avatar Handling Optimization: Replaced constant DOM polling with `animationstart`-based reinjection, ensuring avatars remain visible with minimal performance cost.
- **Bug Fixes**
  - [GGGUX] Fixed an issue where the file panel was obscured by the standing image. Added an observer to dynamically adjust the z-index when the panel is displayed.

## [1.3.2] - 2025-08-20
- **Feature Improvements**
  - **Performance**: Optimized processing during Assistant response streaming, significantly reducing CPU load. (Minimal patch for performance improvements targeted for 1.3.0).

## [1.3.1] - 2025-08-20
- **Fixed**: Fixed a regression introduced in v1.3.0 where toggles in the settings panel would not apply immediately. The root cause was a performance-oriented refactor of the `ObserverManager`; this logic has been reverted to the stable v1.2.1 implementation.
- **Improved**: The following improvements from v1.3.0 have been retained:
  - **Performance**: Optimized the rendering of standing images (`StandingImageManager`) by separating expensive layout calculations from minor UI updates. Layout calculations are now limited to events that directly affect the layout.
  - **Performance**: Removed a performance-intensive sorting process from the message cache (`MessageCacheManager`) that could cause forced browser reflows, eliminating a performance bottleneck.

## [1.3.0] - 2025-08-18
- **Improved**
  - **Performance**: Fundamentally refactored the DOM monitoring logic (`ObserverManager`) to eliminate high CPU usage during AI response streaming. The new system uses targeted, per-element observers instead of a high-frequency polling check, which also resolves avatar display issues more efficiently.
  - **Performance**: Optimized standing image (`StandingImageManager`) rendering by decoupling expensive layout calculations from minor UI updates, triggering them only on actual layout-changing events.
  - **Performance**: Removed a performance bottleneck in the message cache (`MessageCacheManager`) by eliminating a sort operation that forced unnecessary and expensive browser reflows.
- **Changed**
  - **Architecture**: Refactored the base logic for all bubble UI features (`Collapsible`, `ScrollToTop`, `SequentialNav`). The system is now consistently message-centric (`processElement`), removing the legacy turn-based processing (`processTurn`) for improved code clarity and maintainability.
  - [GGGUX] **Refactor**: The visibility check logic was refactored to read its state directly from CSS properties instead of a stale JavaScript object for feature parity with the ChatGPT version.

## [1.2.1] - 2025-08-15
- **Added**: Implemented dynamic UI adjustment to prevent interference when the Canvas feature is active.
  - **Standing Image:** Now hidden when the Canvas is open.
  - [GPTUX] **Settings Button:** Automatically repositions to avoid overlapping with the Canvas.

## [1.2.0] - 2025-08-05
- **New Features**: Added a feature to automatically synchronize settings when the script is used across multiple tabs.
- **Improvement**: Enhanced the theme preview feature. Unset items now inherit values from the user-defined default theme (`defaultSet`), making the preview more accurate and WYSIWYG.
- **Improvement**: Improved the UI for changing theme names, allowing for inline editing.
- Switched from using emojis to SVGs for various icons.
- Improved the initialization logic to enhance stability.
- Fixed a bug related to CSS where some settings were not being applied as intended.
- **Internal Code Improvements**: Other improvements to internal processing.

## [1.1.1] - 2025-07-27
- [GPTUX] **Stability Improvement:** Fixed a stability issue in Firefox environments where the UI (e.g., settings button) would sometimes fail to display or function correctly on initial page load.
  - **Cause:** Likely due to a race condition caused by conflicts with the site's UI rendering process.
  - **Solution:** Revised the initialization logic to ensure the script starts only after the site's UI is fully interactive.
- [GGGUX] **Stability Improvement:** Proactively applied the stability enhancements from `GPTUX v1.1.1` to `GGGUX`.

## [1.1.0] - 2025-07-26
- Changed the order of items on the theme settings screen. The order is now `background color` -> `text color` (background color is now listed first in all blocks).
- Adjusted the "Collapse/Expand All" toggle to ensure the currently highlighted message remains in view.
- **Implemented and optimized message caching**: Introduced a message caching mechanism to improve the efficiency of retrieving and managing message elements. This enhances overall script performance and makes features such as message collapsing, scrolling, and sequential navigation smoother.
- **Improved navigation functionality**: Refined the logic for calculating navigation buttons to enable more accurate jumping between messages.
- **Code Standardization and Improved Maintainability**: Platform-specific logic has been consolidated into the `PlatformAdapter` class.
- Changed the `@connect` definition from `p65536.github.io` to `raw.githubusercontent.com` (also changed the sample image URL in `project_theme_sample.json`).
- **Internal code improvements**: Various changes to enhance code readability and robustness.

## [1.0.0] - 2025-07-21
- First public release
