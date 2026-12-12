import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import proof from '../../../docs/reviews/pr170-cpc54-20261129/retained-routes.json' with {type:'json'};
import published from '../compatibility/published-chapters.json' with {type:'json'};
import anchors from '../compatibility/published-chapter-anchors.json' with {type:'json'};
import {readingTarget} from '../lib/chapter-compatibility.ts';
const digest = (value: unknown) => 'sha256:' + createHash('sha256').update(JSON.stringify(value)).digest('hex');
test('CPC54 scoped coalescing retains every prior route and anchor identity', () => {
 const prior = new Set(proof.prior.froms);
 assert.equal(prior.size, 796);
 const retained = published.entries.filter(row => prior.has(row.from));
 assert.equal(retained.length, prior.size);
 assert.equal(digest(retained.map(({from,anchor}) => ({from,anchor}))), proof.prior.fromAndAnchorSha256);
 // This historical proof owns the prior roots; later restorations have their own contract tests.
 assert.equal(digest(published.identityMoves.filter(row => prior.has(row.from))), proof.prior.identityMovesSha256);
 assert.equal(digest(anchors.requirements.filter(row => prior.has(row.from))), proof.prior.anchorRequirementsSha256);
});
test('all23 scoped logical routes retain their full anchor set and exact source bytes', () => {
 const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
 const rows = proof.rows.flatMap(row => row.aliases);
 assert.equal(rows.length, 23); assert.equal(new Set(rows.map(row => row.from)).size, 23);
 assert.equal(proof.baselineCommit, '688225dd772e78a00e912c1e9afb2f807db2b733');
 for (const document of proof.rows) {
  assert(document.path.startsWith('library/pcrs/constructions-and-construction-services/construction-services/'));
  const bytes = fs.readFileSync(path.join(root, document.path));
  assert.equal('sha256:' + createHash('sha256').update(bytes).digest('hex'), document.sourceSha256);
  for (const alias of document.aliases) {
   assert.deepEqual(published.entries.find(row => row.from === alias.from), {from:alias.from,to:alias.to,anchor:alias.anchor});
   assert.deepEqual(anchors.requirements.find(row => row.from === alias.from)?.anchors, alias.anchors);
   assert(alias.anchor && alias.anchors.includes(alias.anchor));
   assert(alias.baselineFromHtml.bytes > 0 && /^sha256:[a-f0-9]{64}$/.test(alias.baselineFromHtml.sha256));
   assert(alias.baselineToHtml.bytes > 0 && /^sha256:[a-f0-9]{64}$/.test(alias.baselineToHtml.sha256));
   assert.equal(readingTarget(alias.from + '?q=a+b'), alias.to + '?q=a+b#' + encodeURIComponent(alias.anchor));
   assert.equal(readingTarget(alias.from + '#retained'), alias.to + '#retained');
  }
 }
});
