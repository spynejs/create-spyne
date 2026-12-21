#!/usr/bin/env node
// npm create spyne <appName> [options] runs spyne-cli create-app <appName>
// [options]. Everything after the name is spyne-cli's to read; this file adds
// nothing of its own.

import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const require = createRequire(import.meta.url);

/** The path of spyne-cli's own entry file, from its package.json. */
export const cliEntry = () => {
  // spyne-cli does not export its package.json, so walk up from its main file.
  let dir = path.dirname(require.resolve('spyne-cli'));
  for (;;) {
    const manifest = path.join(dir, 'package.json');
    if (fs.existsSync(manifest)) {
      const {name, bin} = JSON.parse(fs.readFileSync(manifest, 'utf8'));
      if (name === 'spyne-cli') return path.join(dir, bin['spyne-cli']);
    }
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error('spyne-cli is not installed');
    dir = parent;
  }
};

/** The arguments spyne-cli is given for the arguments this command was. */
export const cliArgs = (argv) => ['create-app', ...argv];

const isMain = process.argv[1] &&
  import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;

if (isMain) {
  const child = spawn(
      process.execPath,
      [cliEntry(), ...cliArgs(process.argv.slice(2))],
      // SPYNE_CLI_VIA: spyne-cli names its entry point to the generator when an
      // app is made from a description (see spyne-cli's README).
      {stdio: 'inherit', env: {...process.env, SPYNE_CLI_VIA: 'create-spyne'}},
  );
  child.on('error', (err) => {
    console.error(err.message);
    process.exit(1);
  });
  child.on('close', (code, signal) => process.exit(signal ? 1 : code ?? 1));
}
