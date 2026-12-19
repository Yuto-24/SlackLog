# GAS bundle build with Webpack 5

- ID: gas-webpack-build
- Status: verified
- Scope: SlackLog on Webpack 5.106.1; gas-webpack-plugin 1.2.3 and 2.6.0
- Trigger / search terms: `buildInfo.assets`, `optimizeChunkAssets`, `npm run build`, missing GAS top-level entry point
- Last verified: 2026-12-20, Node.js 22.23.2 and npm 10.9.4
- Evidence: [Issue #29](https://github.com/Yuto-24/SlackLog/issues/29), [PR #39](https://github.com/Yuto-24/SlackLog/pull/39), [gas-webpack-plugin upstream](https://github.com/fossamagna/gas-webpack-plugin)

## Observation and cause

At master commit `776eb9c`, a clean install succeeded. Lint and both Jest tests passed, but Webpack failed with `TypeError: Cannot read properties of undefined (reading 'assets')` in `Compilation.createModuleAssets`. The old gas-webpack-plugin 1.2.3 uses the deprecated `optimizeChunkAssets` hook and was developed against Webpack 4.

With the same Webpack 5 configuration and the plugin disabled, bundling succeeded but the generated GAS top-level `createNewFile` declaration was absent. Changing only the plugin dependency to Webpack 5-compatible 2.6.0 and regenerating the lockfile allowed the full `npm run build` command to succeed. The bundle contained the top-level declaration and calling it in a Node VM with a mocked `SpreadsheetApp` produced the expected A1 and A2 values.

## Next-time action

Run `npm ci` followed by `npm run build` when changing Webpack or GAS plugin dependencies. Check that `dist/appsscript.json` matches `src/appsscript.json`, that the JavaScript bundle parses, and that generated GAS entry points have the expected top-level declarations and execute against mocked services.

Run build validation in a disposable checkout. At `776eb9c`, the tracked `dist/slackLog.js` contains older SlackLog source, while the current Webpack configuration generates `dist/bundle.js` from the current `src/index.ts`. The build removes `dist/` before generating its outputs, so validation changes the tracked distribution files. Keep those generated-file changes out of a dependency-only repair.

## Limits

The local VM test covers the current generated entry point and mocked service calls. Actual Google Apps Script execution, account permissions and deployment were not tested.
