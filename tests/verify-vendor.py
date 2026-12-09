"""Read npm archives without executing package code. Report exact bytes and licenses."""
import hashlib, pathlib, subprocess, sys, tarfile
repo, packs = map(pathlib.Path, sys.argv[1:])
def sha(data): return hashlib.sha256(data).hexdigest()
def load(pattern):
    paths = list(packs.glob(pattern))
    assert len(paths) == 1, (pattern, paths)
    with tarfile.open(paths[0]) as t:
        return {m.name: t.extractfile(m).read() for m in t.getmembers() if m.isfile()}
transformers = load("xenova-transformers-2.17.2.tgz")
ort = load("onnxruntime-web-1.14.0.tgz")
jinja = load("huggingface-jinja-0.2.2.tgz")
failures = []
for name, distributions in [
    ("transformers.js", [("Transformers.js min", transformers, "package/dist/transformers.min.js"), ("Transformers.js unminified", transformers, "package/dist/transformers.js")]),
    ("ort-wasm.wasm", [("Transformers.js", transformers, "package/dist/ort-wasm.wasm"), ("ONNX Runtime", ort, "package/dist/ort-wasm.wasm")]),
    ("ort-wasm-simd.wasm", [("Transformers.js", transformers, "package/dist/ort-wasm-simd.wasm"), ("ONNX Runtime", ort, "package/dist/ort-wasm-simd.wasm")]),
]:
    local = (repo/"lib"/name).read_bytes()
    matched = False
    print(name, "local SHA256", sha(local), flush=True)
    for label, archive, key in distributions:
        if key not in archive:
            print("  missing candidate", label, key); continue
        candidate = archive[key]
        same = local == candidate
        print(" ", label, sha(candidate), "EXACT MATCH" if same else "DIFFERS", flush=True)
        matched |= same
    if not matched: failures.append(name+" has no exact match")
def branch_license(path):
    return subprocess.check_output(["git", "-C", str(repo), "show", "a6ca2d79f0f850b764fbc56e71c0985aa94ba2ea:"+path])
for label, archive, path in [
    ("Transformers.js", transformers, "licenses/TRANSFORMERS-APACHE-2.0.txt"),
    ("ONNX Runtime", ort, "licenses/ONNXRUNTIME-MIT.txt"),
    ("Hugging Face Jinja", jinja, "licenses/HUGGINGFACE-JINJA-MIT.txt"),
]:
    keys = [k for k in archive if k.lower() in ("package/license", "package/license.txt", "package/license.md")]
    print(label, "license candidates", keys)
    if not keys and label == "ONNX Runtime":
        # The npm package omits the license. Compare the official version tag instead.
        norm = lambda b: b.replace(b"\r\n",b"\n").strip()
        match = norm((packs/"onnxruntime-tag-LICENSE").read_bytes()) == norm(branch_license(path))
        notices_match = norm((packs/"onnxruntime-tag-ThirdPartyNotices.txt").read_bytes()) == norm(branch_license("licenses/ONNXRUNTIME-THIRD-PARTY.txt"))
        print("ONNX Runtime official v1.14.0 source license match:", match)
        print("ONNX Runtime official v1.14.0 source third-party notices match:", notices_match)
        if not match or not notices_match: failures.append("ONNX source license or notices differ from draft")
        continue
    if not keys:
        failures.append(label+" license absent from npm archive; investigate")
        continue
    norm = lambda b: b.replace(b"\r\n",b"\n").strip()
    match = any(norm(archive[k]) == norm(branch_license(path)) for k in keys)
    print(label, "license matches draft:", match)
    if not match: failures.append(label+" license text differs from draft")
for label, archive in [("Transformers.js",transformers),("ONNX Runtime",ort),("Jinja",jinja)]:
    print(label,"notice-like files", [k for k in archive if "notice" in k.lower() or "license" in k.lower()][:50])
if failures:
    print("Verification gaps:", *failures, sep="\n- ")
    sys.exit(1)
print("All artifact and package-license comparisons passed; asset and dataset rights still require separate review.")
