/**
 * @import {LoadHookSync} from 'node:module'
 */

import fs from 'node:fs'
import {registerHooks} from 'node:module'
import {fileURLToPath} from 'node:url'
import {transformSync} from 'esbuild'

registerHooks({load})

/**
 * A tiny JSX loader.
 *
 * @type {LoadHookSync}
 */
function load(href, context, nextLoad) {
  const url = new URL(href)

  if (!url.pathname.endsWith('.jsx')) {
    return nextLoad(href, context)
  }

  const {code} = transformSync(String(fs.readFileSync(url)), {
    format: 'esm',
    loader: 'jsx',
    sourcefile: fileURLToPath(url),
    sourcemap: 'inline',
    target: 'esnext'
  })

  return {format: 'module', shortCircuit: true, source: code}
}
