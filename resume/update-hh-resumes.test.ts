import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';

test('rejects a missing variants flag value', () => {
  for (const args of [
    ['--variants'],
    ['-v'],
    ['--variants', '-v'],
    ['-v', '--variants'],
  ]) {
    const result = spawnSync(
      process.execPath,
      [
        '--import',
        'tsx',
        path.join(__dirname, 'update-hh-resumes.ts'),
        ...args,
      ],
      { encoding: 'utf8' },
    );

    assert.notEqual(result.status, 0, `Expected ${args.join(' ')} to fail`);
    assert.match(result.stderr, new RegExp(`Missing value for ${args[0]}`));
  }
});
