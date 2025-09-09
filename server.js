import express from 'express';
import { authenticatedUser } from './middleware/auth.js';
import userRouter from './routes/user.routes.js';
import urlRouter from './routes/url.routes.js';

const app=express();

const PORT=process.env.PORT ?? 3000;

app.use(express.json());
app.use(authenticatedUser);

// app.use('/',(req,res)=>{
//    res.status(200).send('Server is running on 3000')
// })

app.use('/user', userRouter);
app.use(urlRouter)

app.listen(PORT, ()=>{
    console.log(`server is listening on ${PORT}`)
})