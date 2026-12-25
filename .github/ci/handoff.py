"""Write one attempt-scoped test fixture to the isolated producer's private outbox."""
import hashlib
import json
import os
import sys
import zipfile
from pathlib import Path


def freeze(kind, source, out):
    if kind == "web":
        names = {"web.tar.gz", "build.log", "handoff.json"}
        if names != {p.name for p in source.iterdir()}:
            raise ValueError("unexpected web handoff")
    elif kind == "product":
        names = {"release.json", "SHA256SUMS", "web-build-handoff.json",
                 "web-build.log", "web-seo.json", "web-build-acceptance.json"}
        for pattern in ("*.tgz", "*.tar.gz", "*.sqlite", "*.sqlite.json"):
            names.update(p.name for p in source.glob(pattern))
        if json.loads((source / "release.json").read_text())["identity"]["sourceCommit"] != os.environ["GITHUB_SHA"]:
            raise ValueError("wrong source")
    else:
        raise ValueError("test fixtures only")
    archive = out / (kind + ".zip")
    with zipfile.ZipFile(archive, "x", compression=zipfile.ZIP_STORED) as z:
        for name in sorted(names):
            member = source / name
            if member.is_symlink() or not member.is_file():
                raise ValueError("invalid member")
            z.write(member, name)
    if archive.stat().st_size > 1500 * 2**20:
        raise ValueError("oversized handoff")
    with archive.open("rb") as f:
        digest = hashlib.file_digest(f, "sha256").hexdigest()
    info = dict(pin=os.environ["GITHUB_SHA"], run=int(os.environ["GITHUB_RUN_ID"]),
                attempt=int(os.environ["GITHUB_RUN_ATTEMPT"]), size=archive.stat().st_size,
                sha256=digest, id=int(digest[:12], 16) + 1)
    (out / (kind + ".json")).write_text(json.dumps(info))
    with open(os.environ["GITHUB_OUTPUT"], "a") as f:
        print("cache-key=" + str(info["id"]), file=f)
        print("digest=" + digest, file=f)


if __name__ == "__main__":
    freeze(sys.argv[1], Path(sys.argv[2]), Path("/outbox"))
