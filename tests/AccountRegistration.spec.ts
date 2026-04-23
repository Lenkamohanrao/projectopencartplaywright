import{test,expect} from '@playwright/test'
import{homepage} from '../pages/HomePage';
import{RegistrationPage} from '../pages/Registrationpage'
import{RandomDataUtil} from '../utils/randomDataGenerator'
import{testconfig} from '../test.config'



test("user registration test @master @regression @sanity",async({page})=>{
const config=new testconfig()
await page.goto(config.appUrl);

const  Homepage=new homepage(page)
await Homepage.clickMyAccount()
await Homepage.clickLinkRegister()

const registrationpage=new RegistrationPage(page)
await registrationpage.enterFirstname(RandomDataUtil.getfirstName());
await registrationpage.enterLastname(RandomDataUtil.getlastname());
await registrationpage.enterEmail(RandomDataUtil.getEmail());
await registrationpage.enterTelephone(RandomDataUtil.getphonenumber())
await registrationpage.enterPassword(RandomDataUtil.getPassword())
await registrationpage.acceptPolicy();
await registrationpage.clickContinue();
await registrationpage.enterConfMsf();

await page.waitForTimeout(3000)






})

