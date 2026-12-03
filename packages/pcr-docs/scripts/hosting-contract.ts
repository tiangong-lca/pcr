import {rawCacheControl} from '../lib/raw-head.ts';
import {STATIC_ROUTE_REWRITES} from "./static-route-aliases.ts";
import {isUnknownRecord,unknownField} from "../../pcr-core/src/types.ts";
import assert from "node:assert/strict";
import { gettingStartedGuides } from "../lib/getting-started.ts";
import { INLINE_DOWNLOAD_NAMES, INLINE_MANIFEST_LIMIT, decodeInlineDownloadUrl } from "./raw-download.ts";
import { createHash } from "node:crypto";
/** Supported EdgeOne patterns include one nested path wildcard or one terminal named segment. */
export function matchesPath(pattern: string, pathname: string) {
  const named=pattern.match(/^(\/(?:[A-Za-z0-9_.-]+\/)*):[A-Za-z_][A-Za-z0-9_]*$/u);
  if (named) {
    const prefix=named[1]!;
    return pathname.startsWith(prefix) && /^[^/]+$/u.test(pathname.slice(prefix.length));
  }
  if (
    !pattern.startsWith("/") ||
    (pattern.match(/\*/gu) ?? []).length > 1 ||
    pattern.includes(":")
  )
    throw new Error("Unsupported hosting path pattern: " + pattern);
  const escaped = pattern
    .split("*")
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"))
    .join(".*");
  return new RegExp("^" + escaped + "$", "u").test(pathname);
}
export function headersFor(config: unknown, pathname: string, { firstMatch = false } = {}) {
  const result: Record<string,string> = {};
  const rules=unknownField(config,"headers") ?? [];
  if(!Array.isArray(rules))throw new TypeError("Hosting headers must be an array");
  for (const rule of rules) {
    if(!isUnknownRecord(rule)||typeof rule.source!=="string"||!Array.isArray(rule.headers))throw new Error("Invalid hosting header rule");
    if (!matchesPath(rule.source, pathname)) continue;
    for (const header of rule.headers){
      if(!isUnknownRecord(header)||typeof header.key!=="string"||typeof header.value!=="string")throw new Error("Invalid hosting header");
      result[header.key.toLowerCase()] = header.value;
    }
    if (firstMatch) break;
  }
  return result;
}
export function verifyHostingContract(config: unknown, downloads: readonly {url:string;name?:string;bytes?:number;sha256?:string}[]) {
  assert.equal(unknownField(config,"outputDirectory"), "packages/pcr-docs/out");
  assert.equal(unknownField(config,"installCommand"), "npm ci --omit=dev --ignore-scripts --no-audit --no-fund");
  assert.equal(unknownField(config,"buildCommand"), "node builder/scripts/product-web-materialize.ts");
  // The provider imports sealed bytes; it does not run the product build toolchain.
  assert.equal(unknownField(config,"nodeVersion"), "24.18.0", "EdgeOne importer requires its qualified preinstalled Node 24 runtime");
  assert.deepEqual(unknownField(config, "rewrites"), STATIC_ROUTE_REWRITES, "Exact Next navigation rewrites are required");
  const redirects = unknownField(config, "redirects");
  assert.ok(Array.isArray(redirects), "Hosting redirects must be an array");
  for (const source of ["/zh", "/zh/"])
    assert.ok(!redirects.some((rule) => isUnknownRecord(rule) && typeof rule.source === "string"
      && matchesPath(rule.source, source)), "Explicit Chinese-home URL must remain readable: " + source);
  for (const source of ['/__next._full.txt', '/index.txt', '/en/docs/pcr/__next._full.txt', '/en/docs/pcr/index.txt', '/zh/docs/pcr/__next._full.txt', '/zh/docs/pcr/index.txt'])
    assert.ok(!redirects.some(rule => isUnknownRecord(rule) && typeof rule.source === 'string' && matchesPath(rule.source, source)), 'Next navigation URLs require HTTP 200 without redirects: ' + source);
  // Specific rules carry their complete required headers, avoiding reliance on overlap precedence.
  for (const firstMatch of [false, true]) {
    for (const route of ['/__next._full.txt', '/index.txt', '/en/docs/pcr/__next._full.txt', '/en/docs/pcr/index.txt', '/zh/docs/pcr/__next._full.txt', '/zh/docs/pcr/index.txt']) {
      const headers = headersFor(config, route, {firstMatch});
      assert.equal(headers['content-type'], 'text/plain; charset=utf-8', 'Next navigation MIME: ' + route);
      assert.equal(headers['cache-control'], 'public, max-age=0, must-revalidate', 'Next navigation freshness: ' + route);
      assert.equal(headers['x-content-type-options'], 'nosniff', 'Next navigation nosniff: ' + route);
    }
    const json = headersFor(config,"/generated/raw/classifications/indexes/cpc-3.0-coverage.json",{firstMatch});
    assert.equal(json["cache-control"],rawCacheControl("application/json"),"Raw JSON proxy transformation policy");
    assert.equal(json["content-disposition"],"attachment","Raw JSON attachment");
    for(const name of ["version.json","raw-manifest.json","data/example.json","search/en-US/example.json","navigation/example.json"]){
      const headers=headersFor(config,"/generated/"+name,{firstMatch});
      assert.equal(headers["cache-control"],rawCacheControl("application/octet-stream"),"Generated asset revalidation: "+name);
      assert.equal(headers["x-robots-tag"],"noindex","Generated asset indexing: "+name);
    }
    const searchBinary=headersFor(config,'/generated/search/en-US/'+'a'.repeat(64)+'.bin',{firstMatch});
    assert.equal(searchBinary['content-type'],'application/octet-stream');
    assert.equal(searchBinary['cache-control'],'public, max-age=0, must-revalidate, no-transform');
    assert.equal(searchBinary['x-content-type-options'],'nosniff');
    assert.equal(searchBinary['x-robots-tag'],'noindex');
    assert.equal(searchBinary['content-encoding'],undefined,'Gzip search files are explicit binary representations');
    const aliasHeaders = headersFor(config, '/generated/static-route-aliases.json', {firstMatch});
    assert.equal(aliasHeaders['cache-control'], 'public, max-age=0, must-revalidate');
    assert.equal(aliasHeaders['x-content-type-options'], 'nosniff');
    for (const guide of gettingStartedGuides) {
    const guideHeaders = headersFor(config, guide.rawUrl, { firstMatch });
    assert.equal(guideHeaders["content-type"], "text/markdown; charset=utf-8");
    assert.equal(guideHeaders["content-disposition"], "inline");
    assert.equal(guideHeaders["x-content-type-options"], "nosniff");
    assert.equal(guideHeaders["cache-control"], "public, max-age=0, must-revalidate");
    }
    for (const raw of downloads) {
      const inline = decodeInlineDownloadUrl(raw.url);
      if (inline) {
        assert.ok(INLINE_DOWNLOAD_NAMES.some(name => name === raw.name), 'Inline download filename');
        if (raw.name === 'manifest.yaml') assert.ok(inline.length <= INLINE_MANIFEST_LIMIT, 'Inline manifest length');
        assert.equal(raw.bytes, inline.length, 'Inline download length');
        assert.equal(raw.sha256, 'sha256:' + createHash('sha256').update(inline).digest('hex'), 'Inline download hash');
        continue;
      }
      const headers = headersFor(config, raw.url, { firstMatch });
      if (/\.(?:md|yaml|json)$/u.test(raw.url)) {
        const type=raw.url.endsWith('.json')?'application/json':'application/octet-stream';
        assert.equal(headers['cache-control'],rawCacheControl(type),"Raw artifact revalidation: "+raw.url);
      }
      assert.equal(
        headers["x-robots-tag"],
        "noindex",
        "Raw artifact noindex: " + raw.url,
      );
      assert.equal(
        headers["content-disposition"],
        "attachment",
        "Raw artifact attachment: " + raw.url,
      );
    }
    for (const file of [
      "search-worker.mjs",
      "search-budget.mjs", "search-demand.mjs", "search-demand-client.mjs", "search-roots.mjs",
      "search-engine.mjs",
      "search-terms.mjs",
      "search-wire.mjs",
      "search-pack.mjs",
      "search-arithmetic.mjs",
      "search-brotli.mjs",
      "brotli-dec.mjs",
    ]) {
      const headers = headersFor(config, "/generated/" + file, { firstMatch });
      assert.match(
        headers["content-type"] ?? "",
        /^text\/javascript/u,
        "Worker module MIME",
      );
      assert.equal(headers["x-robots-tag"], "noindex");
    }
    assert.equal(
      headersFor(config, "/generated/data/example.json", { firstMatch })[
        "x-robots-tag"
      ],
      "noindex",
    );
  }
}
