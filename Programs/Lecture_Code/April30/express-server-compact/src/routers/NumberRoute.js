import express from 'express';
import { product, sum } from "../controller/NumberController.js";

const router= express.Router()  //Router() is a function that will return router

router.post("/sum", sum);
router.post("/product", product);

export default router;