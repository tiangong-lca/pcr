import { createCipheriv, createHash, createPublicKey, publicEncrypt, randomBytes } from "node:crypto";
import { closeSync, lstatSync, openSync, readSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const recipient = createPublicKey({ format: "der", type: "spki",
  key: Buffer.from("MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEA6r+JLtP0H0kXy7KkjKBl1ZP8pcQQ3IJI+fv67Z1RZvBzE+tFSianVXtvjb7zlQ1FQJgUvyEMaTiadsMcf/nGDsXrjemakqnebOVpjLvzodOwcJ48p14uG3oQ6eMi2i+9mC8GLRQPuWUmlflgb8/ggA9gUAb11cdTNVX6nlz3xtgK1qcVl0BiSVIxLTI2WOVbk4bBfgFZ2JLYKX9lnRy9gcTIWJmjkd3dQxfsCI6PjpfsPBV2uwVfbILA/qcdZE0qOA9WkzHGO0IMlDDXnwQMQAIRO1JL7VxOd4M8aARJ051x9yfOoPZL6QTX/FGxwnsCdXkyduqTIknDIhtRujAas0liXzCWEelignH9s+ZtzbPnAMdqReEWhZYnBNgDYPofcfkAktVeWTJ4EsmjmW/LF2W7miHZhDG7g+vC9zO51GlIChk0eMXPNT33zETzTjC0IZWX++DE2NyQgbfXEVyYp/s/Bp564mVX3skUr1zXa8G+9hdK8TP1VzZP0UygRpZhAgMBAAE=", "base64") });
const digest = (b: Buffer) => createHash("sha256").update(b).digest("hex");

// Only the rehearsal receiver has the private key. Bind the complete index
// to the authenticated build log, independently of the preview file channel.
export function exportCandidate(src: string, out: string, sha: string) {
  const names = ["SHA256SUMS", "candidate.json", "library.sqlite", "library.sqlite.json",
    "pcr-web-0.4.18.tar.gz", "release.json", "tiangong-lca-pcr-0.4.18.tgz",
    "tiangong-lca-pcr-library-0.4.18.tgz", "web-seo.json"];
  if (JSON.stringify(readdirSync(src).sort()) !== JSON.stringify(names)) throw Error("Unexpected files");
  const key = randomBytes(32);
  const wrapped = publicEncrypt({ key: recipient, oaepHash: "sha256" }, key).toString("base64");
  const parts = [];
  const buf = Buffer.alloc(16 * 1024 ** 2);
  for (const file of names) {
    const p = path.join(src, file);
    const st = lstatSync(p);
    if (!st.isFile() || st.nlink !== 1 || !st.size || st.size > 1024 ** 3) throw Error("Unexpected member");
    const fd = openSync(p, "r");
    try {
      for (let offset = 0; offset < st.size;) {
        const size = readSync(fd, buf, 0, buf.length, offset);
        if (!size || parts.length >= 96) throw Error("Invalid length");
        const i = parts.length;
        const iv = Buffer.alloc(12);
        iv.writeUInt32BE(i, 8);
        const cipher = createCipheriv("aes-256-gcm", key, iv);
        cipher.setAAD(Buffer.from([sha, i, file, offset].join(":")));
        const bytes = Buffer.concat([cipher.update(buf.subarray(0, size)), cipher.final(), cipher.getAuthTag()]);
        writeFileSync(path.join(out, "part-" + i + ".bin"), bytes, { flag: "wx" });
        parts.push({file, offset, size, hash: digest(bytes)});
        offset += size;
      }
    } finally { closeSync(fd); }
  }
  key.fill(0);
  const index = Buffer.from(JSON.stringify({ schema: 1, sha, wrapped, parts }));
  writeFileSync(path.join(out, "transport.json"), index, { flag: "wx" });
  console.log(JSON.stringify({ event: "probe-handoff", sha, transportSha256: digest(index), count: parts.length }));
}
