import express from 'express';
// import { sum, product } from './controller/NumberController.js';
import NumberRoute from './routers/NumberRoute.js';
import { greet } from './controller/greating.js';

const app = express();
app.use(express.json());

app.get("/", greet);

app.use('/',NumberRoute)

app.listen(2000);