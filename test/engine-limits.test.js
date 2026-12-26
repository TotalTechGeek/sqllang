import test from 'node:test'
import assert from 'node:assert/strict'
import { createEngine, query } from '../src/index.js'

const sql = 'SELECT COUNT(*) AS c FROM t WHERE ' + Array.from({ length: 400 }, (_, i) => 'id = ' + i).join(' OR ')
const data = { t: [{ id: 1 }, { id: 500 }] }

test('a long WHERE is not refused for its nesting', () => {
  for (const interpreted of [false, true]) assert.deepEqual(query(sql, data, { interpreted }), [{ c: 1 }])
})

test('a limit on nesting can be set on the engine', () => {
  const engine = createEngine({ maxRuleDepth: 100 })
  assert.throws(() => query(sql, data, { engine }), (e) => /Rule Depth/.test(e.type ?? e.message))
})
