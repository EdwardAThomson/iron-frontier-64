// Run with Playwright and its Chromium browser installed.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const path = require('node:path')

async function test() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM })
  try {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.route('http://localhost/**', route =>
      route.fulfill({ path: path.join(__dirname, 'index.html') }))
    await page.goto('http://localhost/')
    await page.click('#skirmishStart')
    await page.click('#newgame')
    const result = await page.evaluate(() => {
      aiTime = Infinity
      const hq = own(0, 0)[0], tank = own(0, 11)[0], rifle = own(0, 8)[0]
      add(18, 1, 950, 200)
      labs[1].done.push(9)
      labs[1].charge = 0
      time = 116
      if (!launch(1, 1, hq)) throw Error(launchError(1, 1))
      // At exactly 120 seconds the unbounded animation ratio exceeded one.
      time = 119.96
      tick(.04)
      paint()
      if (hq.off !== time + 13 || !tank.off || rifle.off) throw Error('Wrong EMP targets')
      const start = tank.x
      order(tank, {x: 400, y: 489})
      for (let i = 0; i < 320; i++) tick(.04)
      if (tank.x !== start) throw Error('Tank moved during EMP')
      for (let i = 0; i < 30; i++) tick(.04)
      if (tank.x === start || time < hq.off) throw Error('No recovery')
      for (const t of [165, 240, 300, 400, 600, 1000]) {
        time = t
        for (let i = 0; i < weapons.length; i++) {
          impact({x: 600, y: 450, i, r: weapons[i][3], f: 1})
          paint()
        }
        time += .6
        paint()
        blasts = []
      }
      started = true
      return [price(11, 0), price(11, 1), price(8, 0), price(8, 1), tank.max, tank.speed, own(1, 11)[0].speed]
    })
    assert.deepEqual(result, [225, 203, 50, 45, 425, 31, 36.58])
    await page.waitForFunction(() => time > 1001, null, {timeout: 10000})
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
test().catch(error => { console.error(error); process.exitCode = 1 })
