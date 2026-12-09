# Third-party software and data notices

The root MIT license covers original ZenTree Tabs code and documentation to the extent its copyright holders have authority to license them. It does not replace upstream licenses, cover third-party marks or content, or grant rights to research data or externally hosted model artifacts.

## Bundled runtime

| Component | Evidence / version | License and notices |
| --- | --- | --- |
| Transformers.js (`lib/transformers.js`) | The bundle's environment declares 2.17.2; [upstream package](https://github.com/huggingface/transformers.js/blob/2.17.2/package.json) | [Apache-2.0](licenses/TRANSFORMERS-APACHE-2.0.txt) |
| ONNX Runtime Web and common, including the two WASM binaries in `lib/` | The JS bundle embeds an ONNX Runtime Web 1.14.0 copyright banner; upstream package pins that release | [MIT](licenses/ONNXRUNTIME-MIT.txt), [upstream third-party notices](licenses/ONNXRUNTIME-THIRD-PARTY.txt) |
| @huggingface/jinja | Present in the JS bundle; Transformers.js 2.17.2 [upstream lockfile](https://github.com/huggingface/transformers.js/blob/2.17.2/package-lock.json) pins 0.2.2 | [MIT](licenses/HUGGINGFACE-JINJA-MIT.txt); [upstream repository](https://github.com/huggingface/huggingface.js) |

### Verified artifact provenance (2026-12-09)

The vendored artifacts at main commit `79bcb6a34a7ea66cdb23d9575b170c040d6a2b71` were compared byte-for-byte with pinned official npm archives in [GitHub Actions run 48358979992](https://github.com/shuknuk/zentreeTabs/actions/runs/48358979992).

| Local file | Exact upstream match | SHA-256 |
| --- | --- | --- |
| `lib/transformers.js` | `@xenova/transformers@2.17.2/dist/transformers.min.js` | `bcf7cf304e51f470ed59409622b9d6ffbad80dfcf5baf6a40c919e4b9c4ff812` |
| `lib/ort-wasm.wasm` | Transformers.js 2.17.2 and ONNX Runtime Web 1.14.0 | `bbdcb6b3c7d294577d806077630460be4e13ca35a345acb5e81188e9649fa74a` |
| `lib/ort-wasm-simd.wasm` | Transformers.js 2.17.2 and ONNX Runtime Web 1.14.0 | `9bd07bababc65f53d061f457233eeae501be7ceb8a2adb9eef52d87fe776d865` |

The included Transformers.js and Jinja license texts also matched their npm archives (Jinja 0.2.2). ONNX Runtime Web's npm archive omitted license and notice files, so both included texts were compared with the official [v1.14.0 license](https://github.com/microsoft/onnxruntime/blob/v1.14.0/LICENSE) and [third-party notices](https://github.com/microsoft/onnxruntime/blob/v1.14.0/ThirdPartyNotices.txt); both matched. The upstream ONNX notice file is intentionally retained in full even where some listed components are not in the browser build. The overall Actions job reported failure due to a subsequent Git command run from the wrong working directory, not an artifact or license comparison failure. Retain these license and notice files in any distributable ZIP.

## Model downloaded at runtime

The AI worker requests [Xenova/all-MiniLM-L6-v2](https://huggingface.co/Xenova/all-MiniLM-L6-v2), an ONNX conversion of [sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2). Both model cards declare Apache-2.0. Inference is performed in the browser; initial model retrieval may require a network connection. Model artifacts are separately licensed; the ZenTree MIT license does not apply to them. Verify and pin a model revision before redistributing weights.

## Research datasets

The training scripts reference [TREC 2012 Session Track](https://trec.nist.gov/data/session2012.html), [UMass Task-Aware Query Recommendation](https://ciir.cs.umass.edu/downloads/task-aware-query-recommendation/), and [Mozilla History Search Retrieval](https://huggingface.co/datasets/Mozilla/history-search-retrieval). See [data/README.md](data/README.md) for provenance. Public availability is not permission to redistribute. Generated rows and model outputs are ignored locally; do not publish raw or derived rows or trained weights without verifying applicable terms, privacy, and redistribution rights. Use synthetic fixtures for public tests.

## Other assets

The root MIT grant applies to original project code and documentation, not to third-party material. Third-party names, site favicons, and third-party content visible in demos or screenshots retain their respective rights. The website loads DM Sans and Space Mono from Google Fonts; font files are not bundled in the extension. Media under `public/` and `docs/assets/`, demo videos/GIFs, and branding/icon artwork are excluded from the MIT grant unless their ownership and licensing are established separately. Verify asset provenance before redistributing those files; do not include promotional media in the extension package. Contributions must be made by people authorized to license their changes under the project's terms. The public main history at audit time contained 90 commits attributed to shuknuk; attribution alone does not establish legal ownership of all content.
