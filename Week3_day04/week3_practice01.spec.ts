//Launch salesforce URL and enter valid username and click on continue button
//Enter valid password and click on Log In button -----After that verification code is required. Hence unable to proceed MFA and saleforce home page steps

import test, {chromium} from "@playwright/test";

test("Test to verify Salesforce with valid credentials",async({page}) =>{
await page.goto ("https://login.salesforce.com");
await page.getByRole ("textbox", {name:"Email"}).fill("dannyalex100@gmail.com");
await page.getByRole ("button", {name:"Continue"}).click();
await page.getByLabel ("Password for dannyalex100@gmail.com").fill("Testing@2027");
await page.getByRole ("button",{name:"Log In"}).click();
await page.waitForTimeout(5000);
})

