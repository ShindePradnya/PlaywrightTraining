import { test, expect } from '@playwright/test'


test('Order Product - Sneakers', async function({page}){

    await page.goto('https://demowebshop.tricentis.com/login')

    //login Page  //POM -- Page Object Model
    const email= page.getByLabel('Email:')
    const password=page.getByRole('textbox',{name:'Password'})
    const loginBtn= page.getByRole('button', { name: 'Log in' })
   await email.fill('john.xyz@gmail.com')
   await password.fill('John@123')
   await loginBtn.click()

   await page.waitForTimeout(2000) 

   //selecting the top Menu  homePage
   const topMenu= page.locator('.top-menu li a')
   for(let i=0;i<await topMenu.count();i++){

    const menu= await topMenu.nth(i).textContent()
    if(menu.trim() === 'Apparel & Shoes'){
        await topMenu.nth(i).click()
        break;
    }
   }
    await page.waitForTimeout(2000) 

    //ProductPage
   const products= page.locator('.product-title a')
   for(let i=0;i<await products.count();i++){
       const productName= await products.nth(i).textContent()
       if(productName.trim() === 'Blue and green Sneaker'){
           await products.nth(i).click()
           break;
       }
       
   }
    await page.waitForTimeout(2000) 

    //select size
    const size= page.locator('#product_attribute_28_7_10')
    await size.selectOption({label:'10'})
    await page.waitForTimeout(2000) 


    //select color
    const color= page.locator('.color-container')
    for(let i=0;i<await color.count();i++){

        const colorName= await color.nth(i).getAttribute('title')
        if(colorName.trim() === 'Black'){
            await color.nth(i).click()
            break;
        }
    }
    await page.waitForTimeout(2000)

    //add quantity
    const quantity= page.locator('#addtocart_28_EnteredQuantity')
    await quantity.fill('20')
    await page.waitForTimeout(2000) 

    //click add to cart
    const addToCartBtn= page.locator('#add-to-cart-button-28')
    await addToCartBtn.click()
    await page.waitForTimeout(2000) 

    //shoppincart  Shopping Cart Page
    const shoppingCartLink= page.getByRole('link', { name: 'Shopping cart',exact: true })
    await shoppingCartLink.click()
    await page.waitForTimeout(2000) 


})