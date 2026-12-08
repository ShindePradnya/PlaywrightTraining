import { test, expect } from '@playwright/test'
// array, json, excel
const menu= ["Books","Computers","Electronics","Apparel & Shoes"]

for(let menuData of menu){
test(`Top Menu - ${menuData}`, async function({page}){

    await page.goto('https://demowebshop.tricentis.com/')

//     const topMenu= page.getByText('Books').first()
//    await topMenu.click()

   const topMenu= page.locator('.top-menu li a')
   for(let i=0;i<await topMenu.count();i++){

    const menu= await topMenu.nth(i).textContent()
    if(menu.trim() === menuData){
        await topMenu.nth(i).click()
        break;
    }
   }

    const url= page.url()
    expect(url).toContain(menuData.toLowerCase())
})
}