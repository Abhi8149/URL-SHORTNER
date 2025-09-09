import express from "express";
import { loginBodyValidation, signupBodyValidation } from "../validations/user.request.js";
import { userTable } from "../models/user.model.js";
import db from "../db/index.js";
import { randomBytes, createHmac } from 'crypto';
import { getUserByEmail } from "../services/getUser.js";
import jwt from 'jsonwebtoken';

const router=express.Router()

router.post('/signup',async(req,res)=>{
    const validationResult=await signupBodyValidation.safeParseAsync(req.body);

    if(validationResult.error){
        res.status(400).json({error:validationResult.error.message});
    }

    const {firstname,lastname,email,password}=validationResult.data;

    const existingUser=await getUserByEmail(email);
    if(existingUser){
        res.status(404).json({error:`User with this email ${email} already exist`});
    }
    const salt=randomBytes(255).toString('hex');
    const hashedPassword=createHmac('sha256',salt).update(password).digest('hex')

    const [response]=await db.insert(userTable).values({
        firstname,
        lastname,
        email,
        password:hashedPassword,
        salt
    }).returning({id:userTable.id})

    return res.status(201).json({id:response.id})
})

router.post('/login',async(req,res)=>{
    const validationResult=await loginBodyValidation.safeParseAsync(req.body);

    if(validationResult.error){
        res.status(400).json({error:validationResult.error.message});
    }

    const {email,password}=validationResult.data;

    const getuser=await getUserByEmail(email);

    if(!getuser){
        res.status(400).json({error:`User with this email ${email} does not exist`});
    }

    const userpassword=getuser.password;
    const usersalt=getuser.salt;
    const hashedpassword=createHmac('sha256',usersalt).update(password).digest('hex');

    if(hashedpassword!==userpassword){
        res.status(401).json({error:'Invalid password'});
    }

    const payload={
        id:getuser.id,
        firstname:getuser.firstname,
        email:getuser.email
    }

    const token=jwt.sign(payload,process.env.JWT_SECRET);

    return res.status(200).json({token:token});

})

export default router