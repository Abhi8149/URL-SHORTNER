import {z} from 'zod';

export const signupBodyValidation=z.object({
    firstname:z.string(),
    lastname:z.string().optional(),
    email:z.string().email(),
    password:z.string().min(5)
})

export const loginBodyValidation=z.object({
    email:z.string().email(),
    password:z.string().min(5)
})

export const tokenBodyValidation=z.object({
    token:z.string()
})