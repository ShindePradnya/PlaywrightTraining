import { test, expect } from '@playwright/test'

test('DemoWebShop Valid Login',async function({page}){

    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email= page.getByLabel('Email:')
    const password=page.getByRole('textbox',{name:'Password'})
    const loginBtn= page.getByRole('button', { name: 'Log in' })

  

    // performing actions on webPage await is mandatory
   await email.fill('john.xyz@gmail.com')
   await password.fill('John@123')
   //await page.waitForTimeout(2000) // this is not required 
   await loginBtn.click()
   await page.waitForTimeout(2000) // this is not required 


   // value based assertions  --> store value locally from the website and then assert it
   // Web First Assertions --> you directly assert on the web elements without
   //  storing them locally

   const accEmail= page.getByText('john.xyz@gmail.com')

   //value based assertion
//    const accEmailText= await accEmail.textContent()
//    expect(accEmailText).toBe('john.xyz@gmail.com')

    //web First assertion 
    await expect(accEmail).toHaveText('john.xyz@gmail.com')
    //await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
})


test('DemoWebShop Invalid Login',async function({page}){

    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email= page.getByLabel('Email:')
    const password=page.getByRole('textbox',{name:'Password'})
    const loginBtn= page.getByRole('button', { name: 'Log in' })

  

    // performing actions on webPage await is mandatory
   await email.fill('john.xyz@gmail.com')
   await password.fill('John@12345')
   //await page.waitForTimeout(2000) // this is not required 
   await loginBtn.click()
   await page.waitForTimeout(2000) // this is not required 


   // value based assertions  --> store value locally from the website and then assert it
   // Web First Assertions --> you directly assert on the web elements without
   //  storing them locally

   const errorMsg= page.getByText('The credentials provided are incorrect')
   const errorMsgText= await errorMsg.textContent()
   expect(errorMsgText).toBe('The credentials provided are incorrect')

})