import { test } from '@playwright/test';

test('First test', async function({ browser }) {
const context = await browser.newContext()
const page = await context.newPage()
await page.goto('https://google.com/')
})

test('Second test', async function({ page }) {
await page.goto('https://google.com/')
await expect(page).toHaveTitle("Demo Wen Shop")
})