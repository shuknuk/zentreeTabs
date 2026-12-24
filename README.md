# ZenTree Tabs

<div align="center">
  <img src="icons/logo.svg" alt="ZenTree Tabs Logo" width="128" />
  <h3>Vertical Tree-Style Tab Manager for Chrome</h3>
  <p>Minimalist. Tree-Style. Native.</p>
  <p>
    <a href="https://shuknuk.github.io/zentreeTabs/"><strong>Official Website</strong></a> | 
    <a href="https://zentreetabs.vercel.app/"><strong>Vercel Mirror</strong></a>
  </p>
</div>

<br />


No one has time to switch browsers, because they're too reliant on them *cough Chrome. 

But even those browsers that feature vertical tabs, they don't present them properly. They should be in a tree-style tab, knowing from which main tab other tabs have came from. It becomes so much easier to track that way. 

Which is why I build this: tabs in a vertical layout, nested like branches in a tree. All without switching web browers. 


**ZenTree Tabs**

**ZenTree Tabs** brings vertical, tree-style browsing to the Chrome Side Panel. 

I built this because I wanted the organizational flow and aesthetic of browsers like Arc, but without leaving the Chrome ecosystem. It features automatic nesting, full support for native Tab Groups, and a clean, glassmorphic UI.

## Demo

<div align="center">
  <img src="demo.gif" alt="ZenTree Tabs Demo" width="100%" />
</div>

## Features

- **Tree Layout**: Tabs automatically nest under the tab they were opened from, keeping your research context linked naturally.
  <div align="center">
    <img src="public/nested tabs.png" alt="Nested Tabs Example" width="80%" />
  </div>
- **Native Group Sync**: Chrome Tab Groups show up as folders. Collapsing a folder in the sidebar collapses the actual group in the top strip (and vice versa).
- **Drag & Drop**: Smooth HTML5 drag-and-drop to reorder tabs or change the nesting hierarchy. You can also drag tabs directly into Group Headers.
- **Multi-Select**: Use `Ctrl/Cmd + Click` or `Shift + Click` to select multiple tabs for batch closing or grouping. Unpin tabs before grouping them. If the selection includes a pinned tab, the entire action is cancelled.
- **Enhanced Context Menu**: Right-click any tab for quick actions:
  - Duplicate, reload, or mute/unmute tabs
  - Smart edge detection ensures menu stays visible on screen

- **AI Semantic Grouping (Beta)**: Local AI assistant that understands your research context.
  - **Smart Clustering**: Uses the `all-MiniLM-L6-v2` model to group related tabs across different domains.
  - **Deterministic Labeling**: Generates concise, predictable group names (e.g., "Cookie Research").
  - **Configurable Threshold**: Set minimum tabs (2-5) before auto-grouping same domains.
  - **Local inference**: Semantic grouping runs on your device via WASM. Initial model retrieval may require a network connection; see [Privacy](PRIVACY.md).
- **Theming**:
  - Comes with 9 themes: Cream (Default), Mist, Sage, Blush, Sand, Lavendar, Seaform, Stone, and AMOLED
  - AMOLED theme features pure black background optimized for OLED displays
  - Toggles for "Background Mesh" and "Glassy Tabs" to tweak the look.
  <div align="center">
    <img src="public/colors.png" alt="Theming Options" width="40%" />
  </div>
- **Smart Icons**: Handles system icons (Settings, History) and Extension pages correctly, so you don't get broken favicons.

## Installation

The extension is now available on the **Chrome Web Store**:

[**Get ZenTree Tabs on Chrome Web Store**](https://chromewebstore.google.com/detail/oehbeeknkkjggpkojibjhmkklgodpdbd?utm_source=item-share-cb)

> [!NOTE]  
> The store listing above shows the published version. See [the changelog](CHANGELOG.md) for changes in the development build.

### Manual Installation (Developer Mode)

If you'd like to try the source version, download or clone the repository, open `chrome://extensions`, enable Developer mode, and choose **Load unpacked**. Select the repository root. The source version may differ from the Chrome Web Store version.

## Good to Know

- **New Tabs**: Manually opening a new tab (`Cmd/Ctrl + T`) will always start at the root level to prevent accidental nesting chains.
- **Renaming**: Custom names are stored in local storage, so they won't mess with the actual page title or SEO.
- **Selection**: `Ctrl/Cmd + A` works to select all tabs if you need to clear your workspace quickly.

## Tech Stack

- **AI Infrastructure**: `Transformers.js` + `all-MiniLM-L6-v2` for on-device semantic reasoning.
- **WASM**: WebAssembly for high-performance local inference.
- **Core**: Vanilla JavaScript (ES6+), CSS3, and HTML5.
- **Manifest**: Chrome Extension Manifest V3.
- **Storage**: `chrome.storage.local` to persist tab groupings and custom names.

## License

Original ZenTree Tabs code and documentation are licensed under the [MIT License](LICENSE). Bundled dependencies, model artifacts, research data, and third-party assets retain their respective terms. Branding, icons and promotional media are not included in the MIT grant unless separately licensed. See [third-party notices](THIRD_PARTY_NOTICES.md).

See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute or [SECURITY.md](SECURITY.md) to report a security issue.
