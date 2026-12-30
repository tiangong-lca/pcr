import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { parseHTML } from "linkedom";
import type { DocPage, SiteManifest } from "../lib/types.ts";
import { buildPageVerificationLookups } from "./verify-exported-page.ts";
import { verifyExportedPages } from "./verify-page-pool.ts";

function buildExportFixture(brokenIndex?: number) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pcr-verify-page-pool-"));
  const out = path.join(tmp, "out");
  const app = path.join(tmp, "app");
  const origin = "https://pcr.tiangong.earth";
  fs.mkdirSync(out, { recursive: true });
  fs.mkdirSync(app, { recursive: true });
  for (const stub of ["/en/docs/getting-started/", "/en/docs/pcr/"]) {
    fs.mkdirSync(path.join(out, stub.slice(1)), { recursive: true });
    fs.writeFileSync(path.join(out, stub.slice(1), "index.html"), "<!doctype html><html><body></body></html>");
  }
  const pages: DocPage[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    key: `guide-${i}`,
    url: `/en/docs/guide-${i}/`,
    canonical: `${origin}/en/docs/guide-${i}/`,
    locale: "en",
    language: "en-US",
    kind: "guide",
    slugs: [`guide-${i}`],
    title: `Guide ${i}`,
    description: `Short guide ${i}`,
    indexable: true,
    alternates: {},
    toc: [{ title: "Intro", url: "#intro", depth: 2 }],
    sourceNodeIds: [],
  }));
  for (const [i, page] of pages.entries()) {
    const dir = path.join(out, page.url.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    const h1 = brokenIndex === i ? "" : `<h1>${page.title}</h1>`;
    const html = `<!doctype html><html lang="en-US"><head><link rel="canonical" href="${page.canonical}"><meta name="description" content="${page.description}"></head><body><nav id="nd-sidebar"><a href="/en/docs/getting-started/">Start</a><a href="/en/docs/pcr/">PCR</a></nav>${h1}<h2 id="intro">Intro</h2><a href="/en/docs/guide-0/#intro">Link</a></body></html>`;
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
  const manifest = {
    origin,
    defaultLocale: "zh",
    sourceCommit: "a".repeat(40),
    languages: [{ code: "en-US", route: "en", label: "English", htmlLang: "en-US", required: true }],
    domains: [],
    categoryTitles: {},
    counts: { pcrs: 0, pages: pages.length, sourceBytes: 0 },
    records: [],
    historicalRecords: [],
    coverage: [],
    pages,
  } as unknown as SiteManifest;
  const parsed = new Map<string, Document>();
  const fileFor = (url: string) =>
    path.join(out, decodeURIComponent(new URL(url, origin).pathname), "index.html");
  const readPage = (url: string) => {
    let doc = parsed.get(url);
    if (!doc) {
      doc = parseHTML(fs.readFileSync(fileFor(url), "utf8")).document;
      parsed.set(url, doc);
    }
    return doc;
  };
  return {
    tmp,
    context: {
      app,
      out,
      origin,
      manifest,
      downloads: [],
      ...buildPageVerificationLookups(manifest, []),
      hasRawManifest: false,
      rawEntries: new Set<string>(),
      parsed,
      readPage,
      fileFor,
    },
  };
}

test("exported page verification succeeds identically in serial and parallel worker modes", async () => {
  const { tmp, context } = buildExportFixture();
  try {
    await verifyExportedPages(context, 1);
    await verifyExportedPages(context, 2);
    await verifyExportedPages(context, 4);
    await verifyExportedPages(context, 6);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("exported page verification reports earliest failing page deterministically and handles worker faults", async () => {
  const { tmp, context } = buildExportFixture(1);
  try {
    await assert.rejects(verifyExportedPages(context, 1), /Expected one H1 \/en\/docs\/guide-1\//u);
    await assert.rejects(verifyExportedPages(context, 2), /Expected one H1 \/en\/docs\/guide-1\//u);
    let pidCounter = 2000;
    const fakeChild = (mode: "close" | "malformed") =>
      (() => {
        const child = new EventEmitter() as EventEmitter & {
          pid: number;
          connected: boolean;
          send: (msg: unknown, cb?: (err: Error | null) => void) => boolean;
          kill: () => boolean;
        };
        child.pid = ++pidCounter;
        child.connected = true;
        child.kill = () => {
          child.connected = false;
          setImmediate(() => child.emit("close", 0));
          return true;
        };
        child.send = (_msg, cb) => {
          cb?.(null);
          setImmediate(() => {
            if (mode === "close") child.emit("close", 1);
            else child.emit("message", "bad");
          });
          return true;
        };
        return child;
      }) as never;
    await assert.rejects(verifyExportedPages(context, 2, fakeChild("close")), /closed unexpectedly/u);
    await assert.rejects(verifyExportedPages(context, 2, fakeChild("malformed")), /Malformed/u);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
