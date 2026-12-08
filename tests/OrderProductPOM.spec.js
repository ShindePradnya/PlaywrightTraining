import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { ProductPage } from '../pages/ProductPage'
import { ProductDetailsPage } from '../pages/ProductDetailsPage'

import products from '../util/ProductData.json' with {type: 'json'}


test(`Order Product`, async function({page}){


    const menuCategory='Apparel & Shoes'
    const productName='Blue and green Sneaker'
    const subCategory='Notebooks'

    await page.goto('https://demowebshop.tricentis.com/login')

   const loginPage= new LoginPage(page)
   await loginPage.enterEmail('john.xyz@gmail.com')
   await loginPage.enterPassword('John@123')
   await loginPage.clickLoginBtn()
   await page.waitForTimeout(2000) 


   const homePage= new HomePage(page)
   await homePage.selectTopMenu(menuCategory)
   await page.waitForTimeout(2000) 


   const productPage= new ProductPage(page)
   if(menuCategory==='Computers' || menuCategory==='Electronics'){
        await productPage.selectSubCategory(subCategory)
        await productPage.selectProduct(productName)
   }
   else{
        await productPage.selectProduct(productName)
   }
    
   await page.waitForTimeout(2000) 


   //ProductDetailsPage

   const productDetailsPage= new ProductDetailsPage(page)
   await productDetailsPage.selectSize('10')
   await productDetailsPage.selectColor('Black')
   await productDetailsPage.enterQuantity('20')
   const productPrice = await productDetailsPage.getProductPrice()
   console.log(`${productName} - Product Price: ${productPrice}`)
   await productDetailsPage.clickAddToCart()
   await productDetailsPage.clickShoppingCart()

   await page.waitForTimeout(2000) 

   //Shopping Cart Page
   //verify price
   let totalProductCost = productPrice * 20
   totalProductCost = totalProductCost.toFixed(2)
   console.log(`Total Product Cost: ${totalProductCost}`)


})
