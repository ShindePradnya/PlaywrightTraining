import {test,expect} from '@playwright/test'

test('DatePicker', async ({ page }) => {  

    await page.goto('https://demo.automationtesting.in/Datepicker.html')

    const datePicker = page.locator('#datepicker1')
    await datePicker.click()

    const date= page.getByRole('link',{name:'5',exact:true})
    await date.click()

    const expectedDate= "12/05/2026"
    const actualDate= await datePicker.inputValue()

    //expect(actualDate).toBe(expectedDate)
    await expect(datePicker).toHaveValue(expectedDate)

    await page.waitForTimeout(2000)

  })

  test('Date Picker Table', async({page})=>{

    await page.goto('https://demo.automationtesting.in/Datepicker.html')

    const datePicker = page.locator('#datepicker1')
    await datePicker.click()

    const dateTable = page.locator('.ui-datepicker-calendar')

    const rows= dateTable.locator('tr')
    for(let i=0;i<await rows.count();i++){
        const cols= rows.nth(i).locator('td')
        for(let j=0;j<await cols.count();j++){
            const cell= cols.nth(j)
            const date= await cell.textContent()
            if(date.trim() === '25'){
                await cell.click()
                break
            }
        } 

    }
    await page.waitForTimeout(2000)
  })

  test.only('Date Picker2 traversing with for loop', async({page})=>{

    await page.goto('https://demo.automationtesting.in/Datepicker.html')

    const datePicker = page.locator('#datepicker2')
    await datePicker.click()

    const calendar = page.locator('//div[contains(@class,"datepick-month")]//table');

    const rows= calendar.locator('tr')
    for(let i=0;i<await rows.count();i++){
        const cols= rows.nth(i).locator('td')
        for(let j=0;j<await cols.count();j++){
            const cell= cols.nth(j)
            const date= await cell.textContent()
            if(date.trim() === '25'){
                await cell.click()
                break
            }
        } 

    }

    await page.waitForTimeout(2000)

  })

  test('Date Picker2', async ({ page }) => {  

    await page.goto('https://demo.automationtesting.in/Datepicker.html')

    const calendar = page.locator('#datepicker2')
    await calendar.click()

    const date= page.getByRole('link',{name:'5',exact:true})
    await date.click()

    const expectedDate= "12/05/2026"
    const actualDate= await calendar.inputValue()

    expect(actualDate).toBe(expectedDate)
    await expect(calendar).toHaveValue(expectedDate)

    await page.waitForTimeout(2000)

  })