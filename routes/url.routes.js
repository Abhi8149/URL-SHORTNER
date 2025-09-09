import express from 'express';
import { shortenURLBody } from '../validations/url.request.js';
import { nanoid } from 'nanoid';
import db from '../db/index.js';
import { urlTable } from '../models/index.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import { eq,and} from 'drizzle-orm';


const router=express.Router();


router.post('/shorten', ensureAuthenticated, async(req,res)=>{
    const validationResult=await shortenURLBody.safeParseAsync(req.body);

    if(validationResult.error){
        res.status(400).json({error:validationResult.error.message});
    }

    const {code,targetURL}=validationResult.data;

    const shortcode=code ?? nanoid(7);

    const response=await db.insert(urlTable).values({
        shortcode,
        targetURL,
        userId:req.user.id
    }).returning({id:urlTable.id});


    return res.status(201).json({id:response.id});
})

router.get('/urls',ensureAuthenticated,async(req,res)=>{
    const user=req.user;
    const urls=await db.select().from(urlTable).where(eq(urlTable.userId,user.id));
    return res.status(200).json({urls});
})

router.delete('/:id',ensureAuthenticated,async(req,res)=>{
    const id=req.params.id;

    await db.delete(urlTable).where(and(eq(urlTable.id,id),eq(urlTable.userId,req.user.id)))

    return res.status(200).json({success:'true'})
})

router.get('/:shortcode',async(req,res)=>{
    const shortcode=req.params.shortcode;

    const [result]=await db.select({
        targetURL:urlTable.targetURL
    }).from(urlTable).where(eq(urlTable.shortcode,shortcode));

    if(!result){
        return res.status(404).json({error:`url with this shortcode ${shortcode} does not exist`})
    }

    return res.redirect(result.targetURL);
})

export default router
