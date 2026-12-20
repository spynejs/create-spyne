import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';
import {cliArgs, cliEntry} from './index.js';

test('passes every argument to create-app, unchanged', () => {
  assert.deepEqual(cliArgs(['my-app', '--material', '--no-install']),
      ['create-app', 'my-app', '--material', '--no-install']);
  assert.deepEqual(cliArgs([]), ['create-app']);
});

test('finds spyne-cli\'s entry file', () => {
  assert.ok(fs.existsSync(cliEntry()));
});
