import { test, expect } from '@playwright/test'
import {excelReader} from '../util/ExxcelReader.js'
const testData =excelReader('./util/LoginData.xlsx')
//console.log(testData)


for(let data of testData){
    test(`DemoWebShop Invalid Login with ${data.email}`,async function({page}){
    console.log(data.email)
    console.log(data.password)
    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email= page.getByLabel('Email:')
    const password=page.getByRole('textbox',{name:'Password'})
    const loginBtn= page.getByRole('button', { name: 'Log in' })


    // performing actions on webPage await is mandatory
   await email.fill(data.email)
   await password.fill(data.password)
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
}