import { test, expect } from '@playwright/test'

test('MouseInteractions', async function({page}){

    await page.goto('https://demo.automationtesting.in/Static.html')

    const image1= page.locator('#dragarea #angular')
    const droparea= page.locator('#droparea')

    await image1.dragTo(droparea)

    const image2= page.locator('#mongo')
    
    await image2.hover()
    await page.mouse.down()
    await page.mouse.move(600,600)
    await page.mouse.up()

    //await page.waitForTimeout(2000)

    await expect(droparea.locator('#angular')).toBeVisible()

    await image1.click({button: 'right'})

    await page.mouse.wheel(0, 900)
    await page.waitForTimeout(2000)

})