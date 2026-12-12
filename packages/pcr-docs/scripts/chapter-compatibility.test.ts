import restorations from '../../../classifications/migrations/original-pcr-id-restorations.json' with {type:'json'};
import { middleware } from '../../../middleware.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTER_ALIASES, aliasesForTarget, compatibilityDestination, rewriteChapterRequest, readingTarget } from '../lib/chapter-compatibility.ts';
import {createHash} from 'node:crypto';
import layoutProof from '../../../docs/reviews/pcr168-page-layout-20261129/retained-routes.json' with {type:'json'};
import anchorLedger from '../compatibility/published-chapter-anchors.json' with {type:'json'};
import published from '../compatibility/published-chapters.json' with {type:'json'};
const migration = { pairs: restorations.aliases.map(alias => ({
  sourcePath: alias.source_pcr_path,
  targetPath: 'library/pcrs/' + alias.target.pcr_id.slice('pcr.'.length).split('.').join('/'),
})) };

test('published chapter routes restore exact query and fragment in both languages', () => {
  assert.ok(CHAPTER_ALIASES.length >= layoutProof.prior.routes + layoutProof.removed);
  for (const language of ['en','zh']) {
    const entry=CHAPTER_ALIASES.find(row=>row.from.startsWith('/'+language+'/'))!;
    const query='?q=%E7%AB%A0%E8%8A%82&q=a+b&raw=%2f&empty=';
    for (const hash of ['', '#pcr-7-%E5%88%86%E9%85%8D', '#bad%escape']) {
      const input='https://pcr.tiangong.earth'+entry.from+query+hash;
      const wanted=entry.to+query+(hash||'#'+encodeURIComponent(entry.anchor));
      assert.equal(compatibilityDestination(input,aliasesForTarget(entry.to)),wanted);
      assert.equal(compatibilityDestination('https://pcr.tiangong.earth'+wanted,aliasesForTarget(entry.to)),undefined);
      assert.equal(rewriteChapterRequest(new Request(input)), 'https://pcr.tiangong.earth'+entry.to+query);
    }
    assert.equal(rewriteChapterRequest(new Request('https://pcr.tiangong.earth'+entry.from.slice(0,-1))), 'https://pcr.tiangong.earth'+entry.to);
    assert.equal(rewriteChapterRequest(new Request('https://pcr.tiangong.earth'+entry.from,{method:'HEAD'})), 'https://pcr.tiangong.earth'+entry.to);
    assert.equal(rewriteChapterRequest(new Request('https://pcr.tiangong.earth'+entry.from,{method:'POST'})),undefined);
  }
});
test('only exact old document paths can rewrite, without source mutation or open redirects',()=>{
  const entry=CHAPTER_ALIASES[0]!;
  for(const pathname of ['/','/en/','/unknown/','/generated/raw/a','/_next/static/a.js',entry.from+'index.txt',entry.from+'__next._full.txt',entry.from.replace('/chapters/','/%2fchapters/'),entry.to])
    assert.equal(rewriteChapterRequest(new Request('https://example.org'+pathname)),undefined);
  assert.equal(compatibilityDestination('https://example.org'+entry.from,[]),undefined);
  assert.equal(new Set(CHAPTER_ALIASES.map(row=>row.from)).size,CHAPTER_ALIASES.length);
  assert.equal(published.identityMoves.length,460);
  for(const row of CHAPTER_ALIASES){const move=published.identityMoves.find(item=>row.from===item.from||row.from.startsWith(item.from+'chapters/'));assert.ok(row.to.startsWith(move?.to??row.from.split('/chapters/')[0]!+'/'));assert.ok(row.anchor);assert.ok(!CHAPTER_ALIASES.some(other=>other.from===row.to));}
});

test('actual EdgeOne entry point delegates exact aliases and leaves other requests untouched', async()=>{
 const alias=CHAPTER_ALIASES[0]!;const origin='https://example.org';
 for(const [url,method] of [[alias.from+'?q=1','GET'],[alias.from,'HEAD'],['/_next/static/a.js','GET'],[alias.from,'POST']] as const){
  let rewritten:string|undefined;let passed=false;
  const response=await middleware({request:new Request(origin+url,{method}),rewrite(target){rewritten=target;return new Response('rewritten');},next(){passed=true;return new Response('original');}});
  assert.equal(await response.text(),passed?'original':'rewritten');
  assert.equal(rewritten,rewriteChapterRequest(new Request(origin+url,{method})));
 }
});

test('equivalent percent encodings retain published Unicode chapter access without decoding separators',()=>{
 const row=CHAPTER_ALIASES.find(item=>/%[A-F0-9]{2}/u.test(item.from))!;assert.ok(row);
 const lower=row.from.replace(/%[A-F0-9]{2}/gu,part=>part.toLowerCase());
 assert.equal(rewriteChapterRequest(new Request('https://example.org'+lower+'?q=%2f')), 'https://example.org'+row.to+'?q=%2f');
 assert.equal(compatibilityDestination('https://example.org'+lower,aliasesForTarget(row.to)),row.to+'#'+encodeURIComponent(row.anchor));
 assert.equal(rewriteChapterRequest(new Request('https://example.org'+row.from.replace('/chapters/','/%2Fchapters/'))),undefined);
});

test('retained layout routes preserve the complete prior alias and anchor identities', () => {
  const added = new Map(layoutProof.rows.flatMap(row => row.aliases.map(alias => [alias.from, alias] as const)));
  const digest = (value: unknown) => 'sha256:' + createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const priorSources = new Set(layoutProof.prior.aliasSources);
  const priorMoves = new Set(layoutProof.prior.identityMoveSources);
  assert.equal(priorSources.size, layoutProof.prior.routes);
  assert.equal(added.size, 176);
  assert.equal(digest(published.entries.filter(row => priorSources.has(row.from)).map(({from,anchor}) => ({from,anchor}))), layoutProof.prior.fromAndAnchorSha256);
  assert.equal(digest(published.identityMoves.filter(row => priorMoves.has(row.from))), layoutProof.prior.identityMovesSha256);
  assert.equal(digest(anchorLedger.requirements.filter(row => priorSources.has(row.from))), layoutProof.prior.anchorRequirementsSha256);
  for (const [from, alias] of added) {
    let to=alias.to;for(const pair of migration.pairs)for(const language of ['en','zh']){const previous='/'+language+'/docs/pcr/'+pair.sourcePath.slice('library/pcrs/'.length)+'/';if(to.startsWith(previous))to='/'+language+'/docs/pcr/'+pair.targetPath.slice('library/pcrs/'.length)+'/'+to.slice(previous.length);}
    assert.deepEqual(published.entries.find(row => row.from === from), {from, to, anchor: alias.anchor});
    assert.deepEqual(anchorLedger.requirements.find(row => row.from === from)?.anchors, alias.anchors);
    assert.equal(readingTarget(from + '?q=a+b'), to + '?q=a+b#' + encodeURIComponent(alias.anchor!));
    assert.equal(readingTarget(from + '#exact-fragment'), to + '#exact-fragment');
  }
  for (const href of ['https://elsewhere.invalid/page', '//elsewhere.invalid/page', '/en/docs/no-alias/']) assert.equal(readingTarget(href), href);
});

test('all 91 restored PCR identities preserve both previous document roots without changing query or explicit fragments',()=>{
 assert.equal(migration.pairs.length,91);
 for(const pair of migration.pairs)for(const language of ['en','zh']){
  const from='/'+language+'/docs/pcr/'+pair.sourcePath.slice('library/pcrs/'.length)+'/',to='/'+language+'/docs/pcr/'+pair.targetPath.slice('library/pcrs/'.length)+'/';
  assert(published.identityMoves.some(row=>row.from===from&&row.to===to));
  const row=CHAPTER_ALIASES.find(row=>row.from===from);assert(row&&row.to===to);
  for(const method of ['GET','HEAD'])assert.equal(rewriteChapterRequest(new Request('https://pcr.tiangong.earth'+from+'?q=%2f',{method})),'https://pcr.tiangong.earth'+to+'?q=%2f');
  assert.equal(readingTarget(from+'?q=%2f#existing-anchor'),to+'?q=%2f#existing-anchor');
 }
});
