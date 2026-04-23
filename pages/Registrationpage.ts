import { Page, expect, Locator } from "@playwright/test";

export class RegistrationPage {

  private readonly page: Page;

  // locators
  private readonly txtfirstname: Locator;
  private readonly txtlastname: Locator;
  private readonly txtemail: Locator;
  private readonly txttelephone: Locator;
  private readonly txtpassword: Locator;
  private readonly txtcnfpassword: Locator;
  private readonly chkdpolicy: Locator;
  private readonly btncontn: Locator;
  private readonly confmsg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.txtfirstname = page.locator('#input-firstname');
    this.txtlastname = page.locator('#input-lastname');
    this.txtemail = page.locator('#input-email');
    this.txttelephone = page.locator('#input-telephone');
    this.txtpassword = page.locator('#input-password');
    this.txtcnfpassword = page.locator('#input-confirm');
    this.chkdpolicy = page.locator('input[name="agree"]');
    this.btncontn = page.locator('input[value="Continue"]');
    this.confmsg = page.locator('h1:has-text("Your Account Has Been Created!")');
  }

  /*async completeRegistration(userdata: {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
  }): Promise<void> {

    await this.txtfirstname.fill(userdata.firstName);
    await this.txtlastname.fill(userdata.lastName);
    await this.txtemail.fill(userdata.email);
    await this.txttelephone.fill(userdata.telephone);
    await this.txtpassword.fill(userdata.password);
    await this.txtcnfpassword.fill(userdata.password);

    await this.chkdpolicy.check();
    await this.btncontn.click();
  }

  async verifyRegistrationSuccess(): Promise<void> {
    await expect(this.confmsg).toBeVisible();
  }*/
// My code

async enterFirstname(fname: string) {
  await this.txtfirstname.fill(fname);
}

async enterLastname(lname: string) {
  await this.txtlastname.fill(lname);
}

async enterEmail(email: string) {
  await this.txtemail.fill(email);
}

async enterTelephone(phone: string) {
  await this.txttelephone.fill(phone);
}

async enterPassword(password: string) {
  await this.txtpassword.fill(password);
  await this.txtcnfpassword.fill(password);
}

async acceptPolicy() {
  await this.chkdpolicy.check();
}

async clickContinue() {
  await this.btncontn.click();
}

async enterConfMsf() {
  await this.confmsg.innerText();
}






}