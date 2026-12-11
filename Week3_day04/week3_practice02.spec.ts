//Launch Salesforce URL and Click on login with username button and 
// verify whether the Remember me checkbox, Forgot your password and Use Custom Domain options are present.

import test, {chromium} from "@playwright/test";

test("Test to verify Salesforce login page",async({page}) =>{
await page.goto ("https://login.salesforce.com");
await page.getByRole ("link", {name:"Log In with Username"}).click();
await page.getByRole ("checkbox",{name:"Remember me"}).click();
await page.getByText ("checkbox").isVisible();
await page.getByRole ("link",{name:"Forgot Your Password?"}).isVisible();
await page.getByRole ("link",{name:"Use Custom Domain"}).isVisible();
await page.waitForTimeout (5000);
})