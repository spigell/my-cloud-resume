import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';
import { truncateDescription } from './truncate-description';

test('preserves a long first word within the description limit', () => {
  const description = `${'a'.repeat(170)} trailing words`;

  assert.equal(truncateDescription(description, 160), `${'a'.repeat(159)}…`);
});

test('keeps the word boundary when one fits within the limit', () => {
  assert.equal(
    truncateDescription(`${'a'.repeat(150)} unbrokenword beyond`, 160),
    `${'a'.repeat(150)}…`,
  );
});

test('rejects missing variant flag values', () => {
  for (const args of [['--variant'], ['-v', '--variant']]) {
    const result = spawnSync(
      process.execPath,
      [
        '--import',
        'tsx',
        path.join(__dirname, 'build-website-resume.ts'),
        ...args,
      ],
      { encoding: 'utf8' },
    );

    assert.notEqual(result.status, 0, `Expected ${args.join(' ')} to fail`);
    assert.match(result.stderr, new RegExp(`Missing value for ${args[0]}`));
  }
});

test('rejects an invalid variant name', () => {
  const result = spawnSync(
    process.execPath,
    [
      '--import',
      'tsx',
      path.join(__dirname, 'build-website-resume.ts'),
      '--variant',
      'BAD_Name',
    ],
    { encoding: 'utf8' },
  );

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Invalid resume variant "BAD_Name"/);
});

test('rejects a variant without a data file', () => {
  const result = spawnSync(
    process.execPath,
    [
      '--import',
      'tsx',
      path.join(__dirname, 'build-website-resume.ts'),
      '--variant',
      'no-such-variant',
    ],
    { encoding: 'utf8' },
  );

  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    /Resume data file not found for variant "no-such-variant"/,
  );
});
