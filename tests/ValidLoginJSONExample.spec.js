import { test, expect } from '@playwright/test'

import loginData from '../util/LoginData.json' with {type:"json"}

for(const data of loginData){
test(`Demo Web Shop Valid Login for ${data.email}`,async function({page}){

    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email= page.getByLabel('Email:')
    const password=page.getByRole('textbox',{name:'Password'})
    const loginBtn= page.getByRole('button', { name: 'Log in' })

    // performing actions on webPage await is mandatory
   await email.fill(data.email) //email from loginData
   await password.fill(data.password)
   //await page.waitForTimeout(2000) // this is not required 
   await page.waitForTimeout(2000)
   await loginBtn.click()
   //await page.waitForTimeout(2000) // this is not required 


   // value based assertions  --> store value locally from the website and then assert it
   // Web First Assertions --> you directly assert on the web elements without
   //  storing them locally

   const accEmail= page.getByText(data.email)

   //value based assertion
//    const accEmailText= await accEmail.textContent()
//    expect(accEmailText).toBe('john.xyz@gmail.com')

    //web First assertion 
    await expect(accEmail).toHaveText(data.email)
    //await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
})
}