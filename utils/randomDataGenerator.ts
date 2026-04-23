import { faker, Faker } from "@faker-js/faker";

export class RandomDataUtil
{
 static getfirstName()
 {
    return faker.person.firstName()
 }
 static getlastname()
 {
    return faker.person.lastName()
 }

 static grtfullNmae()
 {
   return faker.person.fullName()
 }

 static getEmail()
 {
    return faker.internet.email()
 }
 static getphonenumber()
 {
    return faker.phone.number()
 }
 static getPassword()
 {
    return faker.internet.password()
 }

}