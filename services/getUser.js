import { eq } from "drizzle-orm"
import db from "../db/index.js"
import { userTable } from "../models/index.js"
export const getUserByEmail=async(email)=>{
    const [user]=await db.select({
        id:userTable.id,
        firstname:userTable.firstname,
        lastname:userTable.lastname,
        password:userTable.password,
        salt:userTable.salt
    }).from(userTable).where(eq(userTable.email,email));

    return user;
}