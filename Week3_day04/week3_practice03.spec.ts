//Login salesforce with invalid Password and Error thrown after clicking on Log In button

import test, {chromium} from "@playwright/test";

test("Test to verify Salesforce with invalid password",async({page}) =>{
await page.goto ("https://login.salesforce.com");
await page.getByRole ("textbox", {name:"Email"}).fill("dannyalex100@gmail.com");
await page.getByRole ("button", {name:"Continue"}).click();
await page.getByLabel ("Password for dannyalex100@gmail.com").fill("Testing@123");
await page.getByText ("Check your login details. If you're still having trouble, verify your credentials or contact your administrator.").isVisible();
await page.getByRole ("button",{name:"Log In"}).click();
await page.waitForTimeout(5000);
})
