import { test, expect } from '@playwright/test'
// json
import menuList from '../util/MenuData.json' with {type:"json"}

for(let menuData of menuList){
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
    const menuwords = menuData.split(' ')
    expect(url).toContain(menuwords[0].toLowerCase())
    //expect(url).toContain(menuwords[1].toLowerCase())
})
}
