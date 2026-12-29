import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// Test the compiled site on loopback. Never send contact data.
const server = await preview({ configFile: false, base: '/bytecoast/', preview: { host: '127.0.0.1' } })
const base = server.resolvedUrls.local[0]
let browser
try {
  browser = await chromium.launch(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE, args: ['--no-sandbox', '--disable-dev-shm-usage'] } : { channel: process.env.BROWSER_CHANNEL || 'chrome' })
  for (const [width, height] of [[1440,900], [768,1024], [390,844], [320,640]]) {
    const page = await browser.newPage({ viewport: {width, height}, hasTouch: width < 1000,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference' })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
    await page.addInitScript(() => { window.open = url => { window.lastLink = url } })
    page.setDefaultTimeout(5000)
    const first = selector => page.locator(selector).first()
    const click = selector => first(selector).click()
    async function check(path, ready) {
      await page.goto(base + path)
      await first(ready).waitFor()
      const problems = await page.evaluate(async () => {
        await document.fonts.ready
        const issues = []
        if (document.documentElement.scrollWidth > innerWidth) issues.push('overflow')
        for (const a of document.links) {
          if (a.origin === location.origin && a.search === location.search && a.hash &&
            !document.getElementById(a.hash.slice(1))) issues.push(a.href)
          if (a.target === '_blank' && !a.relList.contains('noopener')) issues.push(a.href)
        }
        return issues
      })
      assert.deepEqual(problems, [], width + path + JSON.stringify(problems))
    }
    await check('', '.hero')
    const banner = page.locator('.hero-art img')
    await banner.waitFor({ state: 'visible' })
    await banner.evaluate(image => image.decode())
    const bounds = await banner.boundingBox()
    assert.ok(bounds && bounds.width >= 200 && bounds.height >= 150,
      `Banner em ${width}px com dimensões inválidas: ${JSON.stringify(bounds)}`)
    assert.equal(await page.locator('.motion-toggle').count(), 0)
    const motion = () => page.locator('html').getAttribute('data-bc-motion')
    assert.equal(await motion(), width === 320 ? 'off' : 'on')
    if (width !== 320) {
      // Keep click targets stationary while testing individual CSS animations.
      await page.addStyleTag({ content: 'html { scroll-behavior: auto !important }' })
      const running = name => page.waitForFunction(n => document.getAnimations().some(a => a.animationName === n), name)
      await running(width < 1000 ? 'bc-touch-art' : 'bc-art-drift')
      const reveal = selector => first(selector).evaluate(el => el.scrollIntoView({behavior:'instant', block:'center'}))
      await reveal('.work-stage')
      await running('bc-symbol-in')
      await reveal('.quote-panel')
      await click('.quote-types button')
      assert.equal(await first('.quote-options').evaluate(el => getComputedStyle(el).animationName), 'bc-stable-reveal')
      await click('.quote-controls button')
      await first('.quote-types').waitFor()
      await reveal('#faq summary')
      await first('#faq summary').focus()
      await page.keyboard.press('Enter')
      assert.equal(await first('#faq details[open] p').evaluate(el => getComputedStyle(el).animationName), 'bc-panel-in')
      await first('#faq details[open] p').evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
      await page.keyboard.press('Enter')
      await reveal('.hero')
    }
    if (width < 960 && width !== 320) {
      await click('.menu-button')
      await click('.mobile-motion')
      assert.equal(await motion(), 'off')
      await click('.mobile-motion')
      assert.equal(await motion(), 'on')
      await click('.menu-button')
      // Explicit choice only lasts the session; reload to follow the system again.
      await page.evaluate(() => sessionStorage.removeItem('bytecoast-motion'))
      await page.reload()
      await first('.hero').waitFor()
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForSelector('html[data-bc-motion="off"]')
    await page.waitForFunction(() => !document.getAnimations().some(a => a.animationName))
    if (width < 960) {
      await click('.menu-button')
      await first('.nav-open').waitFor()
      await page.keyboard.press('Escape')
      assert.equal(await first('.menu-button').getAttribute('aria-expanded'), 'false')
    }
    for (const name of ['Salutiano Joias', 'Ricali Salgados', 'Igreja Plenitude', 'ID Pro Digital']) {
      await page.locator('.work-picker button').filter({hasText: name}).click()
      assert.equal(await first('.work-copy h3').innerText(), name)
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    assert.match(await first('.work-copy p').innerText(), /fora do ar/)
    assert.equal(await page.locator('.work-feature a').count(), 0)
    await page.locator('.work-controls button').last().click()
    assert.equal(await first('.work-copy h3').innerText(), 'Salutiano Joias')
    await click('.work-controls button')
    assert.equal(await first('.work-copy h3').innerText(), 'ID Pro Digital')
    await first('.quote-float').waitFor({ state: 'hidden' })
    await page.locator('.hero').scrollIntoViewIfNeeded()
    await first('.quote-float').waitFor()
    await click('.hero a[href="#orcamento"]')
    await page.locator('.quote-types button').nth(1).click()
    await first('.quote-options select').selectOption({index: 1})
    await page.fill('.quote-options textarea', 'Loja & café')
    await click('.quote-picks label')
    await page.locator('.quote-options select').last().selectOption('Até 30 dias')
    await click('.quote-controls .button-primary')
    await click('.quote-result button')
    assert.ok(await first('.quote-picks input').isChecked())
    await click('.quote-controls .button-primary')
    const quote = new URL(await first('.quote-result a').getAttribute('href'))
    assert.equal(quote.hostname, 'wa.me')
    if (!quote.searchParams.get('text').includes('Estimativa inicial:')) {
      assert.equal(await first('.quote-result strong').innerText(), 'Valor sob consulta')
    }
    assert.match(quote.searchParams.get('text'), /E-commerce.*checkout online.*Pagamento online.*Loja & café.*Até 30 dias/s)
    await first('.quote-float').waitFor({ state: 'hidden' })
    await page.locator('.quote-result button').last().click()
    for (const [index, expected] of [[0,'Formulário de contato'],[2,'Painel de gestão'],[3,'Correção de erros'],[4,'Definição do escopo']]) {
      await page.locator('.quote-types button').nth(index).click()
      assert.equal(await page.locator('.quote-picks :checked').count(), 0)
      assert.equal(await first('.quote-options textarea').inputValue(), '')
      assert.equal(await first('.quote-options select').inputValue(), '')
      assert.equal(await first('.quote-picks label').innerText(), expected)
      await first('.quote-options select').selectOption({index: 1})
      await click('.quote-picks label')
      await page.fill('.quote-options textarea', 'Teste')
      await click('.quote-controls .button-primary')
      const text = new URL(await first('.quote-result a').getAttribute('href')).searchParams.get('text')
      assert.ok(text.includes(expected) && !text.includes('Pagamento online'))
      await click('.quote-result button')
      await click('.quote-controls button')
    }
    await click('#faq summary')
    await first('#faq details[open] p').waitFor()
    await click('.service-link')
    assert.ok(await first('[name=service]').inputValue())
    await page.fill('[name=name]', '   ')
    await page.fill('textarea[name=description]', 'Teste & ação')
    await click('.form-submit')
    assert.equal(await page.evaluate(() => window.lastLink), undefined)
    await page.fill('[name=name]', 'Ana')
    await click('.form-submit')
    const link = new URL(await page.evaluate(() => window.lastLink))
    assert.equal(link.hostname, 'wa.me')
    assert.match(link.searchParams.get('text'), /Ana.*Teste & ação/s)
    await first('.form-feedback').waitFor()
    await page.fill('[name=company]', 'Teste')
    await first('.form-feedback').waitFor({state:'hidden'})
    await check('?demo=agendamento', '#booking-name')
    assert.equal(await motion(), 'off')
    await click('.booking-time:enabled')
    await page.fill('#booking-name', 'Ana')
    await click('.booking-form [type=submit]')
    await click('.booking-restart')
    await check('?demo=loja', '.shop-add')
    await click('.shop-add')
    await click('[aria-label^="Aumentar"]')
    await click('.shop-fullwidth')
    await click('.shop-fullwidth')
    await click('.shop-fullwidth')
    assert.equal(await page.locator('.shop-remove').count(), 0)
    await check('?demo=gestao', '.dg-search input')
    const rows = page.locator('tbody tr')
    const count = await rows.count()
    await click('.dg-primary')
    await click('.dg-add-confirm button')
    assert.equal(await rows.count(), count + 1)
    await page.fill('.dg-search input', await first('tbody td strong').innerText())
    assert.equal(await page.locator('.dg-status-select').count(), 1)
    await click('.dg-reset')
    assert.equal(await rows.count(), count)
    assert.deepEqual(errors, [])
    console.log(width, height, 'OK')
    await page.close()
  }
} finally {
  await browser?.close()
  await server.close()
}
