import { test, expect } from '@playwright/test'

test('DemoWebShop Valid Login', async function ({ page }) {

    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email = page.getByLabel('Email:')
    const password = page.getByRole('textbox', { name: 'Password' })
    const loginBtn = page.getByRole('button', { name: 'Log in' })



    // performing actions on webPage await is mandatory
    await email.fill('john.xyz@gmail.com')
    await password.fill('John@123')
    //await page.waitForTimeout(2000) // this is not required
    await loginBtn.click()
    await page.waitForTimeout(2000) // this is not required


    // value based assertions  --> store value locally from the website and then assert it
    // Web First Assertions --> you directly assert on the web elements without
    //  storing them locally

    const accEmail = page.getByText('john.xyz@gmail.com')

    //value based assertion
    //    const accEmailText= await accEmail.textContent()
    //    expect(accEmailText).toBe('john.xyz@gmail.com')

    //web First assertion
    await expect(accEmail).toHaveText('john.xyz@gmail.com')
    //await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
})


test('DemoWebShop Invalid Login', async function ({ page }) {

    await page.goto('https://demowebshop.tricentis.com/login')

    //const email= page.locator('#Email')
    const email = page.getByLabel('Email:')
    const password = page.getByRole('textbox', { name: 'Password' })
    const loginBtn = page.getByRole('button', { name: 'Log in' })

    // performing actions on webPage await is mandatory
    await email.fill('john.xyz@gmail.com')
    await password.fill('John@12345')
    //await page.waitForTimeout(2000) // this is not required
    await loginBtn.click()
    await page.waitForTimeout(2000) // this is not required

    // value based assertions  --> store value locally from the website and then assert it
    // Web First Assertions --> you directly assert on the web elements without
    // storing them locally

    const errorMsg = page.getByText('The credentials provided are incorrect')
    const errorMsgText = await errorMsg.textContent()
    expect(errorMsgText).toBe('The credentials provided are incorrect')

})

test('No account test', async function ({ page }) {
    await page.goto('https://demowebshop.tricentis.com/login')
    const email = page.getByLabel('Email:')
    const password = page.getByRole('textbox', { name: 'Password' })
    const loginBtn = page.getByRole('button', { name: 'Log in' })
    await email.fill('john.xyz123@gmail.com')
    await password.fill('John@123')
    await loginBtn.click()
    const noaccountfoundError = page.getByText('No customer account found')
    await expect(noaccountfoundError).toHaveText('No customer account found')
})

test('wrong email format', async function ({ page }) {
    await page.goto('https://demowebshop.tricentis.com/login')
    const email = page.getByLabel('Email:')
    await email.fill('test123gmail.com') 
    const loginBtn = page.getByRole('button', { name: 'Log in' })
    await loginBtn.click()
    const error = page.getByText('Please enter a valid email address.')
    await expect(error).toHaveText('Please enter a valid email address.')
})

test.only('Register with invalid details', async function ({ page }) {
    await page.goto('https://demowebshop.tricentis.com/register')
    await page.locator('#gender-female').check();
    await page.getByRole('textbox', { name: 'First name:' }).fill('')
    await page.getByRole('textbox', { name: 'Last name:' }).fill('')
    await page.getByLabel('Email:').fill('tteess123gmail.com')
    await page.getByRole('textbox', { name: 'Password:',exact: true }).fill('Ford')
    await page.getByRole('textbox', { name: 'Confirm password:' }).fill('123')
    await page.getByRole('button', { name: 'Register' }).click()
    await expect(page.locator('span[for="FirstName"]')).toContainText('First name is required.')
    await expect(page.locator('span[for="LastName"]')).toContainText('Last name is required.')
    await expect(page.locator('span[for="Email"]')).toContainText('Wrong email')
    await expect(page.locator('[data-valmsg-for="Password"]')).toContainText('The password should have at least 6 characters.')
    await expect(page.locator('[data-valmsg-for="ConfirmPassword"]')).toContainText(' The password and confirmation password do not match.')

})

test('Register with valid details', async function ({ page }) {
    await page.goto('https://demowebshop.tricentis.com/register')
    await page.locator('#gender-male').check();
    await page.getByRole('textbox', { name: 'First name:' }).fill('Tom')
    await page.getByRole('textbox', { name: 'Last name:' }).fill('Ford')
    await page.getByLabel('Email:').fill('tteess123@gmail.com')
    await page.getByRole('textbox', { name: 'Password:',exact: true }).fill('Ford@123')
    await page.getByRole('textbox', { name: 'Confirm password:' }).fill('Ford@123')
    await page.getByRole('button', { name: 'Register' }).click()
    await expect(page.locator('.result')).toContainText('Your registration completed')
})
