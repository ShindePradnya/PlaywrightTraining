//const {test} = require('@playwright/test')
import {test} from '@playwright/test'

//fixture

test('First test', async function({browser}){

    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://www.google.com/')

})


test('Second test', async function({page}){
    await page.goto('https://demowebshop.tricentis.com/')
})

