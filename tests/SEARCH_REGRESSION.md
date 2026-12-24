# Search regression tests

Run `node --test tests/search-regression.test.cjs` (Node 20+). Set `ZENTREE_SIDEPANEL` to an alternate sidepanel.js path to compare the contributor's patch against the baseline. This is an isolated test of real production functions with mocked Chrome APIs and simplified rendering, not a browser end-to-end test.

On 2026-12-09, an equivalent in-memory harness against main at `79bcb6a34a7ea66cdb23d9575b170c040d6a2b71` passed 4/9 cases; PR #4 head `69f0d1bf6e83f327c770175f14fd7179eb70c0ef` passed 9/9. The source of the contributor's sidepanel.js exactly matched current main plus the proposed four changes.

This branch intentionally does not duplicate the contributor's fix. It should remain draft until the fix has been integrated; running tests on unpatched main is expected to fail five cases.

## Manual Chrome acceptance

Load the unpacked extension in a clean Chrome profile. Use synthetic example tabs, create native groups, search by title and URL, clear the search, change groups while searching, rename/collapse groups, repeat searches, and confirm no missing tabs or console errors. Also test pin/unpin, group drag-and-drop, collapsed groups, and two browser windows. Record browser version and observed outcomes before release.
