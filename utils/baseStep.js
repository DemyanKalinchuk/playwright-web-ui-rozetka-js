export class Steps {
  constructor(page, testInfo) {
    this.page = page;
    this.testInfo = testInfo;
  }

  async waitUntilVisible(selector, timeout = 10_000) {
    await this.page.locator(selector).first().waitFor({ state: 'visible', timeout });
  }

  async waitForEnabled(selector, timeout = 10_000) {
    const loc = this.page.locator(selector).first();
    await loc.waitFor({ state: 'visible', timeout });
    await this.page.waitForFunction(el => !el.disabled, await loc.elementHandle(), { timeout });
  }

  async waitForGone(selector, timeout = 10_000) {
    await this.page.locator(selector).first().waitFor({ state: 'detached', timeout }).catch(() => {});
  }

  async waitForNetworkIdle(timeoutMs = 600) {
    try { await this.page.waitForLoadState('networkidle', { timeout: timeoutMs }); } catch {}
  }

  async scrollIntoView(selector) {
    await this.page.locator(selector).first().scrollIntoViewIfNeeded();
  }

  async clickIfVisible(target) {
    if (typeof target === 'string' && target.startsWith('css=')) {
      const css = target.replace(/^css=/, '');
      const loc = this.page.locator(css).first();
      if (await loc.isVisible()) await loc.click();
      return;
    }
    const loc = this.page.getByText(target, { exact: false }).first();
    if (await loc.isVisible()) await loc.click();
  }

  async retryableClick(selector, maxRetries = 3) {
    const loc = this.page.locator(selector).first();
    for (let i = 0; i < maxRetries; i++) {
      try { await loc.click(); return; } catch { await this.page.waitForTimeout(250); }
    }
    await loc.click();
  }

  async clickByText(selector, text, exact = false) {
    const loc = this.page.locator(selector).filter({ hasText: text }).first();
    await loc.click();
  }

  async clearAndType(selector, text) {
    const loc = this.page.locator(selector).first();
    await loc.waitFor({ state: 'visible' });
    await loc.fill('');
    await loc.type(text, { delay: 0 });
  }

  async pasteText(selector, text) {
    await this.clearAndType(selector, text);
  }

  async pressShortcut(mod, key) {
    await this.page.keyboard.down(mod);
    await this.page.keyboard.press(key);
    await this.page.keyboard.up(mod);
  }

  async selectByText(selector, text) {
    const loc = this.page.locator(selector).first();
    const tag = await loc.evaluate(el => el.tagName.toLowerCase());
    if (tag === 'select') await loc.selectOption({ label: text });
    else await this.page.getByText(text, { exact: false }).click();
  }

  async assertUrlContains(fragment) {
    await this.page.waitForURL(new RegExp(fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }

  async attachLog(message) {
    if (!this.testInfo) return;
    const buf = Buffer.from(String(message));
    this.testInfo.attachments.push({ name: 'log', contentType: 'text/plain', body: buf });
  }
}