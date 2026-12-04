import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createServer } from 'vite'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const originalNow = Date.now

try {
  const { isRegistrationOpen, REGISTRATION_URL, REGISTRATION_OPENS, EVENT_DATE, EVENT_END } =
    await server.ssrLoadModule('/src/event.ts')
  const { pastJams } = await server.ssrLoadModule('/src/data/pastJams.ts')
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const opening = Date.parse(REGISTRATION_OPENS)
  const start = Date.parse(EVENT_DATE)
  const end = Date.parse(EVENT_END)

  assert.equal(opening, Date.parse('2026-12-20T22:00:00Z'))
  assert.equal(start, Date.parse('2027-01-21T22:00:00Z'))
  assert.equal(end, Date.parse('2027-01-24T22:00:00Z'))
  assert.equal(isRegistrationOpen(opening - 1), false)
  assert.equal(isRegistrationOpen(opening), Boolean(REGISTRATION_URL))
  assert.equal(isRegistrationOpen(start - 1), Boolean(REGISTRATION_URL))
  assert.equal(isRegistrationOpen(start), false)

  const renderAt = time => {
    Date.now = () => time
    return renderToStaticMarkup(React.createElement(App))
  }

  const pending = renderAt(opening - 1)
  assert.match(fs.readFileSync('index.html', 'utf8'), /<html lang="en">/)
  for (const copy of ['UT Pro Game Jam', '22–24 January 2027', 'Opens on 21 December',
    'UT Game Jam 2026', 'Ghost in the Machine', '17–19 April 2026', 'Signal', 'UT Pro Game Jam 2026']) {
    assert.ok(pending.includes(copy), 'Missing public copy: ' + copy)
  }
  assert.doesNotMatch(pending, /<a[^>]*>Register for the jam/)
  assert.match(pending, /role="timer"/)
  assert.equal(pastJams[0].teams, 22)
  assert.equal(pastJams[0].participants, undefined)
  assert.equal(new Set(pastJams.map(jam => jam.url)).size, pastJams.length)
  assert.ok(pending.includes('src="/ati-en.svg"'), 'Missing the English ATI logo')
  assert.ok(pending.includes('src="/cgvr.svg"'), 'Missing the CGVR logo')
  for (const [, asset] of pending.matchAll(/(?:src|href)="(\/[^"?]+)"/g)) {
    assert.ok(fs.existsSync('public' + asset), 'Missing local asset: ' + asset)
  }

  const registration = renderAt(opening)
  if (REGISTRATION_URL) {
    assert.match(registration, /<a[^>]*>Register for the jam/)
  } else {
    assert.match(registration, /Registration link coming soon/)
    assert.doesNotMatch(registration, /<a[^>]*>Register for the jam/)
  }
  const inProgress = renderAt(start)
  assert.match(inProgress, /The jam is on!/)
  assert.doesNotMatch(inProgress, /role="timer"|Register for the jam/)
  assert.match(renderAt(end), /Thanks for jamming!/)

  console.log('PASS: English site, poster, local assets, latest jams, event timing and registration states.')
} finally {
  Date.now = originalNow
  await server.close()
}
