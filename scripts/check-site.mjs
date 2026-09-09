import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createServer } from 'vite'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const originalNow = Date.now
try {
  const { isRegistrationOpen, REGISTRATION_OPENS, EVENT_DATE } = await server.ssrLoadModule('/src/event.ts')
  const opening = Date.parse(REGISTRATION_OPENS)
  assert.equal(opening, Date.parse('2026-09-13T21:00:00Z'))
  assert.equal(isRegistrationOpen(opening - 1), false)
  assert.equal(isRegistrationOpen(opening), true)
  assert.equal(isRegistrationOpen(opening + 1), true)
  assert.equal(Date.parse(EVENT_DATE), Date.parse('2026-10-08T21:00:00Z'))
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  for (const lang of ['et', 'en']) {
    globalThis.window = { location: { search: '?lang=' + lang }, addEventListener() {}, removeEventListener() {} }
    Date.now = () => opening - 1
    const closed = renderToStaticMarkup(React.createElement(App))
    assert.ok(closed.includes(lang === 'et' ? 'AVANEB 14. SEPTEMBRIL' : 'OPENS 14 SEPTEMBER'))
    assert.ok(!closed.includes('href="https://forms.gle/'))
    assert.ok(closed.includes(lang === 'et' ? 'ESIMENE' : 'FIRST'))
    assert.ok(closed.includes('jam-spring-2026.jpg'))
    assert.ok(closed.includes('src="/img/ut-game-jam.png"'))
    assert.ok(closed.includes('photo-wall'))
    assert.ok(closed.includes('“Signal”'))
    assert.ok(closed.includes('9–11 ' + (lang === 'et' ? 'OKT' : 'OCT')))
    for (const match of closed.matchAll(/(?:src|href)="(\/[^"?]+)"/g)) {
      assert.ok(fs.existsSync('public' + match[1]), 'Missing local asset: ' + match[1])
    }
    Date.now = () => opening
    const opened = renderToStaticMarkup(React.createElement(App))
    assert.equal((opened.match(/href="https:\/\/forms.gle\/RHBXeyshtYZ1kqTX6"/g) || []).length, 3)
    assert.ok(!opened.includes('registration-pending'))
  }
  Date.now = () => Date.parse('2026-10-09T09:00:00Z')
  assert.ok(renderToStaticMarkup(React.createElement(App)).includes('The jam is on!'))
  Date.now = () => Date.parse('2026-10-12T09:00:00Z')
  assert.ok(renderToStaticMarkup(React.createElement(App)).includes('Thank you, game makers!'))
  console.log('PASS: both languages, registration boundary (Estonian time), all 3 registration links, dates, archive, local assets and event states.')
} finally {
  Date.now = originalNow
  delete globalThis.window
  await server.close()
}
