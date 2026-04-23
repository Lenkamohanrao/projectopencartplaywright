import {Page,expect,Locator} from "@playwright/test";


export class homepage
{
private readonly page:Page
private readonly linkmyaccunt:Locator;
private readonly linkRegister:Locator;
private readonly linkLogin:Locator;
private readonly txtsearchbox:Locator;
private readonly btnsearch:Locator;


constructor(page:Page)
{
    this.page=page;
    this.linkmyaccunt=page.locator('span:has-text("My Account")')
    this.linkRegister=page.locator('a:has-text("Register")')
    this.linkLogin=page.locator('a:has-text("Login")')
    this.txtsearchbox=page.locator('input[placeholder="Search"]')
    this.btnsearch=page.locator('#search button[type="button"]')
}

async clickMyAccount()
{
    try
    { 
       await this.linkmyaccunt.click();
    }
    catch(error)
    {
          console.log(`Exception Occured while clicking 'MyAccount':${error}`)
          throw error;
    }
}
async clickLinkRegister()
{
    try
    {
      await this.linkRegister.click();
    }
    catch(error)
    {
      console.log(`Exception occured while clicking 'LinkRegister'${error}`)
      throw error;
    }
}
async clickLinkLogin()
{
    try
    {
     await this.linkLogin.click();
    }
    catch(error)
    {
       console.log(`Exception Ocuured while clicling 'LinkLogin'${error}`)
       throw error;
    }
}
async enterProductName(pname:string)
{
    try
    {
      await this.txtsearchbox.fill(pname)
    }
    catch(error)
    {
      console.log(`Exception Occured while entring 'ProductName'${error}`)
      throw error;
    }
}
async clickBtnSearch()
{
   try
   {
     await this.btnsearch.click();
   }
   catch(error)
   {
     console.log(`Exception occured while 'BtnSearch'${error}`)
     throw error;
   }
}
}