import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

import { expect, test } from 'vitest'

import { sortLines } from '../src/sortLines.ts'
import { trixInput } from '../src/trixInput.ts'
import { trixOutput } from '../src/trixOutput.ts'
import { StringWritable } from './StringWritable.ts'

// stripping them after the sort left `abc` in front of `abb`, and a reader
// stops at the first term past the one it wants
test('a word holding a null character sorts by what is written', async () => {
  const output = new StringWritable()
  await pipeline(
    Readable.from(['x ab\0c\ny abb\n']),
    trixInput,
    sortLines,
    trixOutput,
    output,
  )
  expect(output.data).toBe('abb y,1\nabc x,1\n')
})
