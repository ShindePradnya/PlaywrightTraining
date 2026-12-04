import { test,expect } from '@playwright/test'

test('SwitchingWindow',async function({page}){

    await page.goto('https://demo.automationtesting.in/Windows.html')

    const windowBtn = page.getByText('Open New Seperate Windows')
    await windowBtn.click()

    const clickBtn= page.getByRole('button', { name: 'click' })
    //await clickBtn.click()

    const [nextPage, clickAction] =await Promise.all([page.waitForEvent('popup'),clickBtn.click()]) //array of page, 

   // console.log(clickAction)

   const aiAgentLink= nextPage.getByRole('link',{name:'Using AI agents'})
   await aiAgentLink.click()
   await page.waitForTimeout(2000)

   const url= nextPage.url()
   console.log(url)

   await expect(nextPage).toHaveURL('https://www.selenium.dev/documentation/ai_agents/')
})


test('IframeSwitching', async function({page}){

    await page.goto('https://demo.automationtesting.in/Frames.html')

    const frames= page.frames()
    const frame1= frames[1]

    //const frame1= page.frameLocator('#singleframe')
    //const frame1= page.frameLocator("[name='SingleFrame']")
    //const frame1= page.frame('SingleFrame') // older version

    const textBox = frame1.locator("[type='text']").nth(0)
    await textBox.fill('Hello World')
})


test('AlertSwitching', async function({page}){

    await page.goto('https://demo.automationtesting.in/Alerts.html')

    const alert1= page.getByRole('link', { name: 'Alert with OK',exact: true })
    await alert1.click()

    const alertBtn1= page.locator('.btn-danger')

    const alert2= page.getByText('Alert with OK & Cancel', { exact: true })
    await alert2.click()

    const alertBtn2= page.locator('.btn-primary')

    const alert3= page.getByRole('link',{name:'Alert with Textbox'})
    await alert3.click()

    const alertBtn3= page.locator('.btn-info')



    page.on('dialog', async (dialog)=>{
        await page.waitForTimeout(2000)
        dialog.accept('Raksha')
    })

    //await alertBtn1.click()

    // await alertBtn2.click()
    // await page.waitForTimeout(2000)

    await alertBtn3.click()
    await page.waitForTimeout(2000)

    // const textData= await page.locator('#demo').textContent()
    // console.log(textData)

     const textData= await page.locator('#demo1').textContent()
    console.log(textData)

    expect(textData).toContain('Raksha')

})


test.only('makemytrip',async function({page}){
    await page.goto('https://www.makemytrip.com/')
})