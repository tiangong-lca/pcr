import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { parseYaml } from '../../pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../pcr-core/src/types.ts';
import { categoryTitle } from './category-titles.ts';

test('all CPC 3.0 sections and divisions retain official English and complete Chinese labels', () => {
  const filename = path.resolve(
    import.meta.dirname,
    '../../../classifications/systems/cpc/3.0/normalized/hierarchy.json',
  );
  const hierarchy: unknown = JSON.parse(readFileSync(filename, 'utf8'));
  const nodes = unknownField(hierarchy, 'nodes');
  assert.ok(Array.isArray(nodes));
  const categories = nodes.flatMap((node): Array<{ code: string; title: string }> => {
    const code = unknownField(node, 'code');
    if (typeof code !== 'string' || !/^\d{1,2}$/u.test(code)) return [];
    const title = unknownField(node, 'title');
    assert.ok(typeof title === 'string' && title.length > 0);
    return [{ code, title }];
  });
  assert.equal(categories.filter(({ code }) => code.length === 1).length, 10);
  assert.equal(categories.filter(({ code }) => code.length === 2).length, 71);
  assert.deepEqual(
    categories.filter(({ code }) => code.startsWith('9')).map(({ code }) => code).sort(),
    ['9', '91', '92', '93', '94', '95', '96', '97', '98', '99'],
  );

  for (const { code, title } of categories) {
    // Independently reconstruct the retained directory key from classification source titles.
    const normalized = title.normalize('NFKD')
      .replace(/[\u0300-\u036f]/gu, '').toLowerCase().replace(/&/gu, ' and ')
      .replace(/[^a-z0-9]+/gu, '-').replace(/^-+|-+$/gu, '').replace(/-{2,}/gu, '-');
    const slug = normalized.length <= 80 ? normalized
      : `${normalized.slice(0, 71).replace(/-+$/gu, '')}-${createHash('sha256').update(title).digest('hex').slice(0, 8)}`;
    assert.equal(categoryTitle(slug, 'en-US'), title, `CPC ${code}: preserve the exact official title`);
    assert.match(categoryTitle(slug, 'zh-CN'), /\p{Script=Han}/u, `CPC ${code}: missing Chinese label`);
  }
});

test('every material catalog category has a Chinese presentation label', () => {
  const filename = path.resolve(import.meta.dirname, '../../../library/indexes/pcr-index.yaml');
  const records = unknownField(parseYaml(readFileSync(filename, 'utf8')), 'pcrs');
  assert.ok(Array.isArray(records) && records.length > 0, 'The actual material catalog must be present.');
  const categories = new Set<string>();
  for (const record of records) {
    const location = unknownField(record, 'path');
    assert.ok(typeof location === 'string');
    const [, , domain, subdomain] = location.split('/');
    assert.ok(domain && subdomain);
    categories.add(domain); categories.add(subdomain);
  }
  for (const category of categories) {
    assert.match(categoryTitle(category, 'zh-CN'), /\p{Script=Han}/u, `Missing Chinese catalog label: ${category}`);
    assert.ok(categoryTitle(category, 'en-US').length > 0);
  }
});
