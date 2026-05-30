import express from 'express';
// import {pool} from './config/Dbconfig.js'
import StudentRouter from './Router/StudentRouter.js';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());


app.use('/students',StudentRouter);

app.listen(9000);