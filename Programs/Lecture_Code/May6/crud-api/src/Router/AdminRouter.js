import {Router} from 'express';
import {  register } from '../controller/AdminController.js';

const AdminRouter = Router();


AdminRouter.post("/register", register);

export default AdminRouter;
