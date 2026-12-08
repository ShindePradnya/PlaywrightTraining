import {test,expect} from '@playwright/test'

test('RegisterPage', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Register.html')

    const firstName= page.getByPlaceholder('First Name')
    const lastName= page.getByPlaceholder('Last Name')
    const address= page.locator("[ng-model='Adress']")


    await firstName.highlight()
    await firstName.fill('John')
    await lastName.fill('Doe')
    await address.fill('123 Main St')

    await page.waitForTimeout(2000)

    const gender = page.getByLabel('FeMale')
    const cricket = page.locator('#checkbox1')
    const hockey = page.locator('#checkbox3')
     await gender.click()


    //2nd way
    const hobbies= page.locator("[type='checkbox']")
    const hobbyCount= await hobbies.count()
    console.log(`Total hobbies: ${hobbyCount}`)

    for(let i=0;i<hobbyCount;i++){  //nth(index)
        const hobby = await hobbies.nth(i).getAttribute('value')
        console.log(hobby)
        if(hobby.trim() === 'Cricket' )
            await hobbies.nth(i).click()
    }

     await page.waitForTimeout(2000)

    //assertions web first assertions
    // await expect(gender).toBeChecked()
    // await expect(cricket).toBeChecked()
    // await expect(hockey).toBeChecked()

    //assertion second way value based assertion
    const isHobbySelected= await cricket.isChecked()
    expect(isHobbySelected).toBe(true) //toBethruthy

    expect(await gender.isChecked()).toBeTruthy()

    await page.waitForTimeout(2000)

    const skills= page.locator('#Skills')
    //await skills.click()
    //await skills.selectOption('Java') // value
   // await skills.selectOption({label:'Data Analytics'})
   await skills.selectOption({index:1})


   const language= page.locator('#msdd')
   await language.click()

//    const arabic= page.getByText('Arabic')
//    await arabic.click()

//     const english = page.getByText('English')
//     await english.click()

    const languages = page.locator('.ui-corner-all')
    const count= await languages.count()
    console.log(`Total languages: ${count}`)

    //await languages.first().click()
    //await languages.last().click()
    await languages.nth(2).click()

    // for(let i=0;i<count;i++){
    //     const lang= await languages.nth(i).textContent()
    //     if(lang.trim() === 'Dutch' || lang.trim()==='Danish'){
    //         await languages.nth(i).click()
    //     }
    // }

     await page.waitForTimeout(2000)

     const confirmPassord= page.locator('#secondpassword')
     //await confirmPassord.scrollIntoViewIfNeeded()
     await confirmPassord.click()

     await page.waitForTimeout(2000)

     //javascript to scroll into view if needed

    //  await page.evaluate(()=>{
    //     window.scrollBy(0, 0)
    //  })


})