# Privacy Policy for ZenTree Tabs

**Last updated: December 24, 2026**

## Data Collection
ZenTree Tabs processes tab titles and URLs in your browser. AI grouping uses a local model for inference.

## Local Storage
The extension stores user preferences (such as UI settings and tree state) locally in your browser using Chrome's storage API. This data never leaves your device.

## Permissions
- **tabs, tabGroups**: Read tab information to build the tree hierarchy
- **sidePanel**: Display the tab tree interface
- **storage**: Save your preferences locally
- **favicon**: Display website icons
- **bookmarks**: Manage bookmarks from the extension
- **downloads**: Export tab session data

## Third Parties
When AI grouping is enabled, the extension may download the Xenova/all-MiniLM-L6-v2 model and tokenizer from Hugging Face and its file hosts. These requests expose ordinary connection information such as your IP address. The extension does not send tab titles or URLs to the model host for inference.

## Contact
For questions about this privacy policy, please open an issue at: https://github.com/shuknuk/zentreetabs/issues
