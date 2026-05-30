import express from 'express';
// import {pool} from './config/Dbconfig.js'
import StudentRouter from './Router/StudentRouter.js';
import AdminRouter from './Router/AdminRouter.js';
import cors from 'cors';
import AuthRouter from './Router/AuthRouter.js';


const app = express();
app.use(cors())
app.use(express.json());

app.use('/students',StudentRouter);
app.use('/admins',AdminRouter)
app.use('/auth', AuthRouter);

app.listen(9000);