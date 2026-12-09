# Contributing to ZenTree Tabs

Thanks for helping improve the extension.

1. Check existing issues before opening a new bug report or feature request.
2. For bugs, include Chrome version, OS, extension version, reproduction steps and expected vs. actual behavior. Use synthetic tab titles and URLs; never include private browsing history, credentials or tokens.
3. Fork the project and create a focused branch. Keep unrelated refactors and experimental model work separate.
4. Load the repository as an unpacked extension in Chrome via `chrome://extensions` with Developer mode enabled. Test search, pinning, native groups, drag-and-drop and relevant settings. Open `tests/test_grouping.html` using a local web server for grouping checks and report results; no automated browser coverage is claimed yet.
5. Open a PR describing what changed, why, and tests performed. A maintainer will review before merging.

By submitting new contributions, you agree to license code you have the right to contribute under the project's MIT license. Third-party components retain their own licenses; disclose them and include required attribution. See [third-party notices](THIRD_PARTY_NOTICES.md).

Do not submit raw browsing data, private session exports, research datasets with unverified rights, or secrets. For security issues, see [SECURITY.md](SECURITY.md).
