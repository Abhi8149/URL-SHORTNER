import jwt from 'jsonwebtoken';

/**
 * 
 * @param {import("express").Request} req 
 * @param {import("express").Response} res 
 * @param {import("express").NextFunction} next 
 */
export const authenticatedUser=async(req,res,next)=>{
    const authHeader=req.headers['authorization'];

    if(!authHeader) return next();

    if(!authHeader.startsWith('Bearer')){
       return res.status(403).json({error:'token should start with Bearer'});
    }

    const token=authHeader.split(' ')[1];

    const payload=jwt.verify(token,process.env.JWT_SECRET);

    req.user=payload;
    next();
}

export const ensureAuthenticated=async(req,res,next)=>{
    if(!req.user || !req.user.id){
        return res.status(400).json({error:'User must be logged in to access'});
    }

    next();
}