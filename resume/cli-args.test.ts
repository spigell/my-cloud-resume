import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getArgValue } from './src/cli-args';

const flags = ['--variant', '-v'];

test('returns undefined when no flag is present', () => {
  assert.equal(getArgValue(flags, []), undefined);
  assert.equal(
    getArgValue(flags, ['node', 'script.ts', '--other', 'x']),
    undefined,
  );
});

test('returns the value after a long flag', () => {
  assert.equal(
    getArgValue(flags, ['--variant', 'sre-devops-en']),
    'sre-devops-en',
  );
});

test('returns the value after a short flag', () => {
  assert.equal(getArgValue(flags, ['-v', 'sre-devops-ru']), 'sre-devops-ru');
});

test('uses the last occurrence across aliases', () => {
  assert.equal(getArgValue(flags, ['-v', 'a', '--variant', 'b']), 'b');
  assert.equal(getArgValue(flags, ['--variant', 'a', '-v', 'b']), 'b');
});

test('throws when the flag is the last argument', () => {
  assert.throws(() => getArgValue(flags, ['--variant']), {
    message: 'Missing value for --variant',
  });
  assert.throws(() => getArgValue(flags, ['x', '-v']), {
    message: 'Missing value for -v',
  });
});

test('throws when the next argument starts with a dash', () => {
  assert.throws(() => getArgValue(flags, ['-v', '--variant', 'b']), {
    message: 'Missing value for -v',
  });
  assert.throws(() => getArgValue(flags, ['--variant', '-x']), {
    message: 'Missing value for --variant',
  });
});
