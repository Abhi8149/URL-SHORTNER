import {z} from 'zod';

export const shortenURLBody=z.object({
    code:z.string().min(7).optional(),
    targetURL:z.string()
})