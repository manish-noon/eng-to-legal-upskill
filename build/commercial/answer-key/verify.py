"""Audit the public extraction key and print a flat table. Run from any directory."""
import hashlib
import json
from pathlib import Path


def main():
    root = Path(__file__).resolve().parents[3]
    course = root / "courses" / "commercial"
    manifest = json.loads((root / "build/commercial/sources/manifest.json").read_text())
    key = json.loads((course / "data/precedents.json").read_text())
    assert len(key) == len(manifest) == len({row["id"] for row in key})
    for reference, row in zip(manifest, key):
        for name in ("id", "title", "file", "source", "family"):
            assert row[name] == reference[name], (row["id"], name)
        document = (course / "docs" / row["file"]).read_bytes()
        assert hashlib.sha256(document).hexdigest() == reference["text_sha256"]
        body = document.decode("utf-8").split("\n\n", 1)[1]
        assert len(row["fields"]) >= 2
        for field in row["fields"]:
            assert len(set(field["options"])) == len(field["options"]) >= 3
            assert field["options"].count(field["value"]) == 1
            assert field["quote"] in body and 1 <= len(field["quote"].split()) <= 25
            assert field["section"].strip() and field["prompt"].strip()
            print(row["id"], field["section"], field["value"], sep="\t")


if __name__ == "__main__":
    main()
