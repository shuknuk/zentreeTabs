# Third-party software and data notices

The root MIT license covers original ZenTree Tabs code and documentation to the extent its copyright holders have authority to license them. It does not replace upstream licenses, cover third-party marks or content, or grant rights to research data or externally hosted model artifacts.

## Bundled runtime

| Component | Evidence / version | License and notices |
| --- | --- | --- |
| Transformers.js (`lib/transformers.js`) | The bundle's environment declares 2.17.2; [upstream package](https://github.com/huggingface/transformers.js/blob/2.17.2/package.json) | [Apache-2.0](licenses/TRANSFORMERS-APACHE-2.0.txt) |
| ONNX Runtime Web and common, including the two WASM binaries in `lib/` | The JS bundle embeds an ONNX Runtime Web 1.14.0 copyright banner; upstream package pins that release | [MIT](licenses/ONNXRUNTIME-MIT.txt), [upstream third-party notices](licenses/ONNXRUNTIME-THIRD-PARTY.txt) |
| @huggingface/jinja | Present in the JS bundle; Transformers.js 2.17.2 [upstream lockfile](https://github.com/huggingface/transformers.js/blob/2.17.2/package-lock.json) pins 0.2.2 | [MIT](licenses/HUGGINGFACE-JINJA-MIT.txt); [upstream repository](https://github.com/huggingface/huggingface.js) |

The included upstream texts are copied from the cited Transformers.js 2.17.2 and ONNX Runtime 1.14.0 sources and the Hugging Face JS repository. The version evidence above is not a byte-for-byte provenance attestation. Before shipping a new package, compare the vendored JS/WASM against the exact upstream distribution, confirm the Jinja version and all transitive notices, document any modifications, and retain these notices in the distributable ZIP. If origin cannot be established, replace the artifacts with verified pinned distributions and retest. The upstream ONNX Runtime notice file covers more components than may actually be present in the browser build.

## Model downloaded at runtime

The AI worker requests [Xenova/all-MiniLM-L6-v2](https://huggingface.co/Xenova/all-MiniLM-L6-v2), an ONNX conversion of [sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2). Both model cards declare Apache-2.0. Inference is performed in the browser; initial model retrieval may require a network connection. Model artifacts are separately licensed; the ZenTree MIT license does not apply to them. Verify and pin a model revision before redistributing weights.

## Research datasets

The training scripts reference [TREC 2012 Session Track](https://trec.nist.gov/data/session2012.html), [UMass Task-Aware Query Recommendation](https://ciir.cs.umass.edu/downloads/task-aware-query-recommendation/), and [Mozilla History Search Retrieval](https://huggingface.co/datasets/Mozilla/history-search-retrieval). See [data/README.md](data/README.md) for provenance. Public availability is not permission to redistribute. Generated rows and model outputs are ignored locally; do not publish raw or derived rows or trained weights without verifying applicable terms, privacy, and redistribution rights. Use synthetic fixtures for public tests.

## Other assets

Third-party names, site favicons, and third-party content visible in demos or screenshots retain their respective rights. Confirm asset provenance and any additional attribution before redistribution. Contributions must be made by people authorized to license their changes under the project's terms.
